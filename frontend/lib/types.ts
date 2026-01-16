// Core type definitions for the e-commerce platform

// User Roles
export type UserRole = "user" | "admin" | "store_owner"

// User and Authentication
export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Product
export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: string
  subcategory?: string
  rating: number
  reviews: number
  stock: number
  seller: {
    id: string
    name: string
    rating: number
  }
  specifications?: Record<string, string>
  tags?: string[]
  createdAt: Date
  updatedAt: Date
}

// Cart
export interface CartItem {
  productId: string
  quantity: number
  price: number
  product?: Product
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  tax: number
  total: number
}

// Order
export interface Order {
  id: string
  userId: string
  items: CartItem[]
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  shippingAddress: Address
  subtotal: number
  tax: number
  shipping: number
  total: number
  paymentMethod: string
  createdAt: Date
  updatedAt: Date
  estimatedDelivery?: Date
}

// Address
export interface Address {
  id?: string
  fullName: string
  phone: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault?: boolean
}

// Wishlist
export interface WishlistItem {
  productId: string
  addedAt: Date
}

// Category
export interface Category {
  id: string
  name: string
  icon?: string
  description?: string
}

// Review
export interface Review {
  id: string
  productId: string
  userId: string
  rating: number
  comment: string
  helpful: number
  createdAt: Date
}

// Filter Options
export interface FilterOptions {
  category?: string
  priceRange?: [number, number]
  rating?: number
  inStock?: boolean
  search?: string
  sortBy?: "relevance" | "price-low" | "price-high" | "rating" | "newest"
}

// API Response
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
