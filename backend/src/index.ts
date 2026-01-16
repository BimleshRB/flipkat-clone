import express, { NextFunction, Request, Response } from "express"
import cors from "cors"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { PrismaClient, Role, User } from "@prisma/client"
import { z } from "zod"

dotenv.config()

const prisma = new PrismaClient()
const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret"
const TAX_RATE = 0.18
const SHIPPING_FLAT = 50

interface AuthRequest extends Request {
  user?: { id: string; role: Role }
}

const formatUser = (user: User) => {
  const { password, ...safe } = user
  return safe
}

const signToken = (user: User) =>
  jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" })

const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const header = req.headers.authorization
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, error: "Authentication required" })
  }

  try {
    const token = header.split(" ")[1]
    const payload = jwt.verify(token, JWT_SECRET) as { userId: string; role: Role }
    req.user = { id: payload.userId, role: payload.role }
    next()
  } catch (err) {
    return res.status(401).json({ success: false, error: "Invalid or expired token" })
  }
}

const requireRole = (roles: Role[]) => (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(401).json({ success: false, error: "Authentication required" })
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, error: "Access denied - insufficient permissions" })
  }
  next()
}

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "API is healthy" })
})

// Authentication
app.post("/api/auth/signup", async (req, res) => {
  const schema = z.object({ email: z.string().email(), name: z.string().min(2), password: z.string().min(6) })
  const parse = schema.safeParse(req.body)
  if (!parse.success) {
    return res.status(400).json({ success: false, error: "Invalid request parameters" })
  }

  const { email, name, password } = parse.data
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return res.status(400).json({ success: false, error: "Email already registered" })
  }

  const hashed = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({ data: { email, name, password: hashed, role: Role.user } })
  const token = signToken(user)
  res.status(201).json({ success: true, data: { user: formatUser(user), token } })
})

app.post("/api/auth/login", async (req, res) => {
  const schema = z.object({ email: z.string().email(), password: z.string().min(6) })
  const parse = schema.safeParse(req.body)
  if (!parse.success) {
    return res.status(400).json({ success: false, error: "Invalid request parameters" })
  }
  const { email, password } = parse.data
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ success: false, error: "Authentication required" })

  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(401).json({ success: false, error: "Authentication required" })

  const token = signToken(user)
  res.json({ success: true, data: { user: formatUser(user), token } })
})

// Products
app.get("/api/products", async (req, res) => {
  const page = Number(req.query.page) || 1
  const limit = Math.min(Number(req.query.limit) || 20, 100)
  const category = (req.query.category as string) || undefined
  const search = (req.query.search as string) || undefined
  const priceMin = req.query.priceMin ? Number(req.query.priceMin) : undefined
  const priceMax = req.query.priceMax ? Number(req.query.priceMax) : undefined
  const rating = req.query.rating ? Number(req.query.rating) : undefined
  const sortBy = (req.query.sortBy as string) || "relevance"

  const where: any = {}
  if (category) where.category = category
  if (rating) where.rating = { gte: rating }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
      { category: { contains: search, mode: "insensitive" } },
    ]
  }
  if (priceMin !== undefined || priceMax !== undefined) {
    where.price = {}
    if (priceMin !== undefined) where.price.gte = priceMin
    if (priceMax !== undefined) where.price.lte = priceMax
  }

  const orderBy: any = (() => {
    switch (sortBy) {
      case "price-low":
        return { price: "asc" }
      case "price-high":
        return { price: "desc" }
      case "rating":
        return { rating: "desc" }
      case "newest":
        return { createdAt: "desc" }
      default:
        return { createdAt: "desc" }
    }
  })()

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy,
      include: { images: true, seller: true },
    }),
    prisma.product.count({ where }),
  ])

  const mapped = products.map((p) => ({
    ...p,
    images: p.images.map((i) => i.url),
  }))

  res.json({
    success: true,
    data: {
      products: mapped,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    },
  })
})

app.get("/api/products/:id", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: { images: true, seller: true },
  })
  if (!product) return res.status(404).json({ success: false, error: "Resource not found" })
  res.json({ success: true, data: { ...product, images: product.images.map((i) => i.url) } })
})

// Cart
const computeCart = (items: { quantity: number; price: number }[]) => {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const tax = Math.round(subtotal * TAX_RATE)
  const total = subtotal + tax
  return { subtotal, tax, total }
}

app.get("/api/cart", authenticate, async (req: AuthRequest, res) => {
  const items = await prisma.cartItem.findMany({
    where: { userId: req.user!.id },
    include: { product: { include: { images: true, seller: true } } },
  })

  const cartItems = items.map((item) => ({
    productId: item.productId,
    quantity: item.quantity,
    price: item.price,
    product: item.product ? { ...item.product, images: item.product.images.map((i) => i.url) } : undefined,
  }))

  const totals = computeCart(items)
  res.json({ success: true, data: { items: cartItems, ...totals } })
})

app.post("/api/cart/add", authenticate, async (req: AuthRequest, res) => {
  const schema = z.object({ productId: z.string(), quantity: z.number().int().min(1) })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })

  const { productId, quantity } = parse.data
  const product = await prisma.product.findUnique({ where: { id: productId } })
  if (!product) return res.status(404).json({ success: false, error: "Resource not found" })

  const existing = await prisma.cartItem.findUnique({ where: { userId_productId: { userId: req.user!.id, productId } } })
  const item = existing
    ? await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity, price: product.price },
      })
    : await prisma.cartItem.create({ data: { userId: req.user!.id, productId, quantity, price: product.price } })

  res.json({ success: true, data: item })
})

app.put("/api/cart/update", authenticate, async (req: AuthRequest, res) => {
  const schema = z.object({ productId: z.string(), quantity: z.number().int() })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })
  const { productId, quantity } = parse.data

  const existing = await prisma.cartItem.findUnique({ where: { userId_productId: { userId: req.user!.id, productId } } })
  if (!existing) return res.status(404).json({ success: false, error: "Resource not found" })

  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: existing.id } })
    return res.json({ success: true, message: "Cart item removed" })
  }

  const product = await prisma.product.findUnique({ where: { id: productId } })
  if (!product) return res.status(404).json({ success: false, error: "Resource not found" })

  const updated = await prisma.cartItem.update({
    where: { id: existing.id },
    data: { quantity, price: product.price },
  })
  res.json({ success: true, data: updated })
})

app.delete("/api/cart/items/:productId", authenticate, async (req: AuthRequest, res) => {
  const existing = await prisma.cartItem.findUnique({
    where: { userId_productId: { userId: req.user!.id, productId: req.params.productId } },
  })
  if (!existing) return res.status(404).json({ success: false, error: "Resource not found" })
  await prisma.cartItem.delete({ where: { id: existing.id } })
  res.json({ success: true, data: await prisma.cartItem.findMany({ where: { userId: req.user!.id } }) })
})

app.delete("/api/cart", authenticate, async (req: AuthRequest, res) => {
  await prisma.cartItem.deleteMany({ where: { userId: req.user!.id } })
  res.json({ success: true, message: "Cart cleared" })
})

// Orders
app.post("/api/orders", authenticate, async (req: AuthRequest, res) => {
  const schema = z.object({
    shippingAddress: z.object({
      fullName: z.string(),
      phone: z.string(),
      street: z.string(),
      city: z.string(),
      state: z.string(),
      postalCode: z.string(),
      country: z.string(),
    }),
    paymentMethod: z.string(),
  })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })

  const cartItems = await prisma.cartItem.findMany({
    where: { userId: req.user!.id },
    include: { product: true },
  })
  if (cartItems.length === 0) return res.status(400).json({ success: false, error: "Cart is empty" })

  const totals = computeCart(cartItems)
  const order = await prisma.order.create({
    data: {
      userId: req.user!.id,
      status: "pending",
      shippingAddress: parse.data.shippingAddress,
      subtotal: totals.subtotal,
      tax: totals.tax,
      shipping: SHIPPING_FLAT,
      total: totals.total + SHIPPING_FLAT,
      paymentMethod: parse.data.paymentMethod,
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      items: {
        create: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: { items: true },
  })

  await prisma.cartItem.deleteMany({ where: { userId: req.user!.id } })
  res.status(201).json({ success: true, data: order })
})

app.get("/api/orders", authenticate, async (req: AuthRequest, res) => {
  const page = Number(req.query.page) || 1
  const limit = Math.min(Number(req.query.limit) || 10, 50)
  const status = (req.query.status as string) || undefined

  const where: any = { userId: req.user!.id }
  if (status) where.status = status

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: { items: { include: { product: { include: { images: true } } } } },
    }),
    prisma.order.count({ where }),
  ])

  res.json({
    success: true,
    data: {
      orders: orders.map((o) => ({
        ...o,
        items: o.items.map((i) => ({
          ...i,
          product: i.product ? { ...i.product, images: i.product.images.map((img) => img.url) } : undefined,
        })),
      })),
      pagination: { total, page, limit, pages: Math.ceil(total / limit) },
    },
  })
})

app.get("/api/orders/:id", authenticate, async (req: AuthRequest, res) => {
  const order = await prisma.order.findFirst({
    where: { id: req.params.id, userId: req.user!.id },
    include: { items: { include: { product: { include: { images: true } } } } },
  })
  if (!order) return res.status(404).json({ success: false, error: "Resource not found" })
  res.json({
    success: true,
    data: {
      ...order,
      items: order.items.map((i) => ({
        ...i,
        product: i.product ? { ...i.product, images: i.product.images.map((img) => img.url) } : undefined,
      })),
    },
  })
})

app.put("/api/orders/:id/cancel", authenticate, async (req: AuthRequest, res) => {
  const order = await prisma.order.findFirst({ where: { id: req.params.id, userId: req.user!.id } })
  if (!order) return res.status(404).json({ success: false, error: "Resource not found" })
  if (order.status === "shipped" || order.status === "delivered") {
    return res.status(400).json({ success: false, error: "Order cannot be cancelled" })
  }
  const updated = await prisma.order.update({ where: { id: order.id }, data: { status: "cancelled" } })
  res.json({ success: true, data: updated })
})

// Wishlist
app.get("/api/wishlist", authenticate, async (req: AuthRequest, res) => {
  const items = await prisma.wishlistItem.findMany({
    where: { userId: req.user!.id },
    include: { product: { include: { images: true } } },
  })
  res.json({
    success: true,
    data: {
      items: items.map((i) => ({
        productId: i.productId,
        addedAt: i.addedAt,
        product: i.product ? { ...i.product, images: i.product.images.map((img) => img.url) } : undefined,
      })),
    },
  })
})

app.post("/api/wishlist/add", authenticate, async (req: AuthRequest, res) => {
  const schema = z.object({ productId: z.string() })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })
  const product = await prisma.product.findUnique({ where: { id: parse.data.productId } })
  if (!product) return res.status(404).json({ success: false, error: "Resource not found" })

  const item = await prisma.wishlistItem.upsert({
    where: { userId_productId: { userId: req.user!.id, productId: parse.data.productId } },
    update: {},
    create: { userId: req.user!.id, productId: parse.data.productId },
  })
  res.json({ success: true, data: item })
})

app.delete("/api/wishlist/items/:productId", authenticate, async (req: AuthRequest, res) => {
  const existing = await prisma.wishlistItem.findUnique({
    where: { userId_productId: { userId: req.user!.id, productId: req.params.productId } },
  })
  if (!existing) return res.status(404).json({ success: false, error: "Resource not found" })
  await prisma.wishlistItem.delete({ where: { id: existing.id } })
  res.json({ success: true, data: { removed: req.params.productId } })
})

// User profile
app.get("/api/user/profile", authenticate, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.id } })
  res.json({ success: true, data: user ? formatUser(user) : null })
})

app.put("/api/user/profile", authenticate, async (req: AuthRequest, res) => {
  const schema = z.object({ name: z.string().optional(), phone: z.string().optional() })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })

  const updated = await prisma.user.update({
    where: { id: req.user!.id },
    data: { ...parse.data },
  })
  res.json({ success: true, data: formatUser(updated) })
})

app.post("/api/user/addresses", authenticate, async (req: AuthRequest, res) => {
  const schema = z.object({
    fullName: z.string(),
    phone: z.string(),
    street: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
    country: z.string(),
    isDefault: z.boolean().optional(),
  })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })

  if (parse.data.isDefault) {
    await prisma.address.updateMany({ where: { userId: req.user!.id }, data: { isDefault: false } })
  }

  const address = await prisma.address.create({ data: { ...parse.data, userId: req.user!.id } })
  res.status(201).json({ success: true, data: address })
})

app.get("/api/user/addresses", authenticate, async (req: AuthRequest, res) => {
  const addresses = await prisma.address.findMany({ where: { userId: req.user!.id }, orderBy: { createdAt: "desc" } })
  res.json({ success: true, data: addresses })
})

// Admin endpoints
app.get("/api/admin/dashboard", authenticate, requireRole([Role.admin]), async (_req, res) => {
  const [totalUsers, totalOrders, totalProducts, orders, products] = await Promise.all([
    prisma.user.count(),
    prisma.order.count(),
    prisma.product.count(),
    prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.product.findMany({ include: { orderItems: true }, take: 5 }),
  ])

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)
  const topProducts = products
    .map((p) => ({ id: p.id, name: p.name, sales: p.orderItems.reduce((s, i) => s + i.quantity, 0) }))
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5)

  res.json({
    success: true,
    data: {
      totalUsers,
      totalOrders,
      totalRevenue,
      totalProducts,
      recentOrders: orders,
      topProducts,
    },
  })
})

app.get("/api/admin/users", authenticate, requireRole([Role.admin]), async (req, res) => {
  const page = Number(req.query.page) || 1
  const limit = Math.min(Number(req.query.limit) || 10, 50)
  const search = (req.query.search as string) || undefined

  const where: any = {}
  if (search) where.OR = [{ email: { contains: search, mode: "insensitive" } }, { name: { contains: search, mode: "insensitive" } }]

  const [users, total] = await Promise.all([
    prisma.user.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { createdAt: "desc" } }),
    prisma.user.count({ where }),
  ])

  res.json({ success: true, data: { users: users.map(formatUser), pagination: { total, page, limit, pages: Math.ceil(total / limit) } } })
})

app.put("/api/admin/users/:id", authenticate, requireRole([Role.admin]), async (req, res) => {
  const schema = z.object({ role: z.nativeEnum(Role).optional(), name: z.string().optional(), phone: z.string().optional() })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })

  const user = await prisma.user.update({ where: { id: req.params.id }, data: parse.data })
  res.json({ success: true, data: formatUser(user) })
})

app.get("/api/admin/orders", authenticate, requireRole([Role.admin]), async (_req, res) => {
  const orders = await prisma.order.findMany({ include: { items: true, user: true }, orderBy: { createdAt: "desc" } })
  res.json({ success: true, data: orders })
})

app.put("/api/admin/orders/:id/status", authenticate, requireRole([Role.admin]), async (req, res) => {
  const schema = z.object({ status: z.string() })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })
  const order = await prisma.order.update({ where: { id: req.params.id }, data: { status: parse.data.status } })
  res.json({ success: true, message: "Order status updated", data: order })
})

// Seller endpoints
app.get("/api/seller/dashboard", authenticate, requireRole([Role.store_owner]), async (req: AuthRequest, res) => {
  const products = await prisma.product.findMany({ where: { sellerId: req.user!.id }, include: { orderItems: true } })
  const orderItems = await prisma.orderItem.findMany({ where: { product: { sellerId: req.user!.id } }, include: { order: true } })

  const totalSales = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const totalOrders = new Set(orderItems.map((i) => i.orderId)).size

  res.json({
    success: true,
    data: {
      totalProducts: products.length,
      totalSales,
      totalOrders,
      averageRating: products.length ? products.reduce((s, p) => s + p.rating, 0) / products.length : 0,
      recentOrders: orderItems.slice(-5).reverse(),
    },
  })
})

app.post("/api/seller/products", authenticate, requireRole([Role.store_owner]), async (req: AuthRequest, res) => {
  const schema = z.object({
    name: z.string(),
    description: z.string(),
    price: z.number().int(),
    originalPrice: z.number().int().optional(),
    category: z.string(),
    stock: z.number().int(),
    images: z.array(z.string()).optional(),
  })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })

  const product = await prisma.product.create({
    data: {
      ...parse.data,
      image: parse.data.images?.[0] || "",
      sellerId: req.user!.id,
      tags: undefined,
      images: parse.data.images ? { create: parse.data.images.map((url) => ({ url })) } : undefined,
    },
    include: { images: true },
  })

  res.status(201).json({ success: true, data: { ...product, images: product.images.map((i) => i.url) } })
})

app.get("/api/seller/products", authenticate, requireRole([Role.store_owner]), async (req: AuthRequest, res) => {
  const products = await prisma.product.findMany({ where: { sellerId: req.user!.id }, include: { images: true } })
  res.json({ success: true, data: products.map((p) => ({ ...p, images: p.images.map((i) => i.url) })) })
})

app.put("/api/seller/products/:id", authenticate, requireRole([Role.store_owner]), async (req: AuthRequest, res) => {
  const schema = z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    price: z.number().int().optional(),
    originalPrice: z.number().int().optional(),
    category: z.string().optional(),
    stock: z.number().int().optional(),
    images: z.array(z.string()).optional(),
  })
  const parse = schema.safeParse(req.body)
  if (!parse.success) return res.status(400).json({ success: false, error: "Invalid request parameters" })

  const existing = await prisma.product.findFirst({ where: { id: req.params.id, sellerId: req.user!.id }, include: { images: true } })
  if (!existing) return res.status(404).json({ success: false, error: "Resource not found" })

  if (parse.data.images) {
    await prisma.productImage.deleteMany({ where: { productId: existing.id } })
    await prisma.productImage.createMany({ data: parse.data.images.map((url) => ({ url, productId: existing.id })) })
  }

  const updated = await prisma.product.update({
    where: { id: existing.id },
    data: { ...parse.data, image: parse.data.images?.[0] ?? existing.image },
    include: { images: true },
  })

  res.json({ success: true, data: { ...updated, images: updated.images.map((i) => i.url) } })
})

app.get("/api/seller/orders", authenticate, requireRole([Role.store_owner]), async (req: AuthRequest, res) => {
  const items = await prisma.orderItem.findMany({
    where: { product: { sellerId: req.user!.id } },
    include: { product: true, order: true },
  })

  res.json({ success: true, data: items })
})

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  res.status(500).json({ success: false, error: "Internal server error" })
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}/api`)
})
