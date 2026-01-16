import "dotenv/config"
import { PrismaClient, Role } from "@prisma/client"
import bcrypt from "bcryptjs"

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = "file:./dev.db"
}

const prisma = new PrismaClient()

async function main() {
  console.log("Seeding database...")
  await prisma.wishlistItem.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.address.deleteMany()
  await prisma.productImage.deleteMany()
  await prisma.product.deleteMany()
  await prisma.user.deleteMany()

  const passwordHash = await bcrypt.hash("password123", 10)

  const user = await prisma.user.create({
    data: { email: "user@example.com", name: "John Doe", password: passwordHash, role: Role.user, phone: "+91-9999999999" },
  })

  const admin = await prisma.user.create({
    data: { email: "admin@example.com", name: "Admin User", password: passwordHash, role: Role.admin },
  })

  const seller = await prisma.user.create({
    data: { email: "seller@example.com", name: "Store Owner", password: passwordHash, role: Role.store_owner },
  })

  await prisma.address.create({
    data: {
      userId: user.id,
      fullName: user.name,
      phone: user.phone || "",
      street: "123 Main St",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400001",
      country: "India",
      isDefault: true,
    },
  })

  const products = [
    {
      name: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
      price: 4999,
      originalPrice: 7999,
      image: "/wireless-headphones.png",
      images: [
        "/wireless-headphones-blue.jpg",
        "/wireless-headphones-back.png",
        "/wireless-headphones-side.png",
      ],
      category: "Electronics",
      rating: 4.5,
      reviews: 2341,
      stock: 45,
      specifications: {
        "Driver Size": "40mm",
        "Frequency Response": "20Hz - 20kHz",
        Impedance: "32 Ohm",
        Connectivity: "Bluetooth 5.0",
        "Battery Life": "30 hours",
        Weight: "250g",
      },
    },
    {
      name: "4K Ultra HD Smart TV 55\"",
      description: "Stunning 4K resolution with HDR support and built-in smart apps.",
      price: 34999,
      originalPrice: 49999,
      image: "/smart-tv-4k.jpg",
      images: ["/smart-tv-4k-display.jpg", "/smart-tv-4k-remote.jpg"],
      category: "Electronics",
      rating: 4.6,
      reviews: 1205,
      stock: 12,
      specifications: {
        Resolution: "4K UHD (3840 x 2160)",
        "Refresh Rate": "60Hz",
        "Display Type": "LED",
        "Smart OS": "Android TV",
        "HDMI Ports": "3",
      },
    },
    {
      name: "Premium Cotton T-Shirt",
      description: "100% organic cotton t-shirt, comfortable and breathable.",
      price: 599,
      originalPrice: 999,
      image: "/cotton-tshirt.png",
      images: ["/white-cotton-tshirt.png", "/cotton-tshirt-black.jpg"],
      category: "Fashion",
      rating: 4.4,
      reviews: 856,
      stock: 120,
      specifications: {
        Material: "100% Organic Cotton",
        "Fit Type": "Regular",
        "Care Instructions": "Machine wash cold",
      },
    },
    {
      name: "Stainless Steel Kitchen Knife Set",
      description: "Professional-grade knife set with 6 pieces and magnetic stand.",
      price: 2499,
      originalPrice: 3999,
      image: "/kitchen-knife-set.jpg",
      images: ["/kitchen-knife-set-display.jpg"],
      category: "Home & Kitchen",
      rating: 4.7,
      reviews: 1452,
      stock: 38,
      specifications: {
        Material: "German Stainless Steel",
        "Number of Pieces": "6",
        "Blade Length": "Varies 5-8 inches",
      },
    },
    {
      name: "Professional Yoga Mat",
      description: "Non-slip yoga mat with carrying strap, 6mm thickness.",
      price: 1299,
      originalPrice: 1999,
      image: "/rolled-yoga-mat.png",
      images: ["/yoga-mat-purple.jpg", "/rolled-yoga-mat.png"],
      category: "Sports & Outdoors",
      rating: 4.5,
      reviews: 945,
      stock: 67,
      specifications: {
        Thickness: "6mm",
        Material: "PVC and TPE blend",
        "Carrying Strap": "Included",
        Length: "72 inches",
      },
    },
    {
      name: "The Great Gatsby - Hardcover",
      description: "Classic novel by F. Scott Fitzgerald, beautiful hardcover edition.",
      price: 599,
      originalPrice: 899,
      image: "/the-great-gatsby-book.jpg",
      images: ["/the-great-gatsby-hardcover-cover.jpg"],
      category: "Books",
      rating: 4.8,
      reviews: 2103,
      stock: 156,
      specifications: {
        Author: "F. Scott Fitzgerald",
        Format: "Hardcover",
        Pages: "180",
        Language: "English",
      },
    },
  ]

  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        sellerId: seller.id,
        tags: undefined,
        images: { create: product.images.map((url) => ({ url })) },
      },
    })
  }

  console.log("Seed completed.")
  console.log("Login credentials: user@example.com / admin@example.com / seller@example.com with password password123")
}

main()
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
