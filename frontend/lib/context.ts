// Context providers for global state management

import type { User, Cart } from "./types"

// Auth Context
export interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, name: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

// Cart Context
export interface CartContextType {
  cart: Cart
  addToCart: (productId: string, quantity: number, price: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

// Mock current user (in production, this would come from backend auth)
export const getCurrentUser = (): User => {
  // Default user for demonstration - in production, this would be determined by actual authentication
  return {
    id: "user-1",
    email: "user@example.com",
    name: "John Doe",
    role: "user",
    createdAt: new Date(),
  }
}

// Mock admin user
export const getMockAdminUser = (): User => {
  return {
    id: "admin-1",
    email: "admin@example.com",
    name: "Admin User",
    role: "admin",
    createdAt: new Date(),
  }
}

// Mock store owner user
export const getMockStoreOwnerUser = (): User => {
  return {
    id: "store-1",
    email: "seller@example.com",
    name: "Store Owner",
    role: "store_owner",
    createdAt: new Date(),
  }
}
