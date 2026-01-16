// Authentication utilities and role-based access control

import type { User, UserRole } from "./types"

// Permission matrix for role-based access control
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  user: [
    "view:products",
    "search:products",
    "manage:cart",
    "place:order",
    "view:order",
    "manage:wishlist",
    "view:profile",
    "update:profile",
  ],
  admin: [
    // All user permissions
    ...([
      "view:products",
      "search:products",
      "manage:cart",
      "place:order",
      "view:order",
      "manage:wishlist",
      "view:profile",
      "update:profile",
    ] as const),
    // Admin specific
    "view:all-users",
    "view:all-orders",
    "update:order-status",
    "manage:categories",
    "view:analytics",
    "manage:products",
    "delete:user",
    "delete:product",
  ],
  store_owner: [
    // All user permissions
    ...([
      "view:products",
      "search:products",
      "manage:cart",
      "place:order",
      "view:order",
      "manage:wishlist",
      "view:profile",
      "update:profile",
    ] as const),
    // Store owner specific
    "create:product",
    "update:product",
    "delete:product",
    "view:sales",
    "manage:inventory",
    "view:fulfillment",
    "view:seller-analytics",
  ],
}

// Check if user has permission
export const hasPermission = (user: User | null, permission: string): boolean => {
  if (!user) return false
  return ROLE_PERMISSIONS[user.role]?.includes(permission) ?? false
}

// Check if user can access admin features
export const isAdmin = (user: User | null): boolean => {
  return user?.role === "admin"
}

// Check if user is store owner
export const isStoreOwner = (user: User | null): boolean => {
  return user?.role === "store_owner"
}

// Check if user is regular user
export const isRegularUser = (user: User | null): boolean => {
  return user?.role === "user"
}

// Require admin role
export const requireAdmin = (user: User | null): boolean => {
  return isAdmin(user)
}

// Require authentication
export const requireAuth = (user: User | null): boolean => {
  return !!user
}
