"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Search, ShoppingCart, LogOut, Heart, BarChart3, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/hooks/useAuth"
import { useCart } from "@/hooks/useCart"
import type { UserRole } from "@/lib/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
  onSearch?: (query: string) => void
}

export function Header({ onSearch }: HeaderProps) {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch?.(searchQuery)
  }

  const getRoleLabel = (role: UserRole): string => {
    const labels: Record<UserRole, string> = {
      user: "Customer",
      admin: "Administrator",
      store_owner: "Seller",
    }
    return labels[role]
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-elevation-2 border-b border-border">
      {/* Main Navigation Bar */}
      <div className="container-lg flex items-center justify-between gap-4 py-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 group">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">
              SH
            </div>
            <span className="text-2xl font-bold text-primary hidden sm:inline">ShopHub</span>
          </div>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md hidden sm:block">
          <div className="flex items-center bg-input rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-smooth">
            <Input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 bg-transparent placeholder:text-muted-foreground focus:ring-0"
            />
            <Button type="submit" size="sm" variant="ghost" className="rounded-none px-3 hover:bg-muted">
              <Search className="w-4 h-4 text-primary" />
            </Button>
          </div>
        </form>

        {/* Right Actions */}
        <div className="flex items-center gap-1 sm:gap-3">
          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="p-2.5 hover:bg-muted rounded-lg transition-smooth hidden sm:flex items-center justify-center"
            title="Wishlist"
          >
            <Heart className="w-5 h-5 text-muted-foreground hover:text-secondary" />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="p-2.5 hover:bg-muted rounded-lg transition-smooth flex items-center justify-center relative"
            title="Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5 text-muted-foreground hover:text-primary" />
            {cart.items && cart.items.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {cart.items.length}
              </span>
            )}
          </Link>

          {/* User Menu */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2.5 hover:bg-muted gap-2">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {user.name.charAt(0)}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-foreground">
                    {user.name.split(" ")[0]}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-white">
                <div className="px-2 py-1.5">
                  <p className="font-semibold text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{getRoleLabel(user.role)}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer text-foreground hover:bg-muted">
                    Profile & Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/orders" className="cursor-pointer text-foreground hover:bg-muted">
                    My Orders
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/addresses" className="cursor-pointer text-foreground hover:bg-muted">
                    Saved Addresses
                  </Link>
                </DropdownMenuItem>

                {/* Role-based menu items */}
                {user.role === "admin" && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/admin/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <BarChart3 className="w-4 h-4" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}

                {user.role === "store_owner" && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/seller/dashboard" className="flex items-center gap-2 cursor-pointer">
                        <BarChart3 className="w-4 h-4" />
                        Seller Dashboard
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="flex items-center gap-2 text-destructive cursor-pointer">
                  <LogOut className="w-4 h-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild size="sm" className="hidden sm:flex bg-primary hover:bg-blue-700">
              <Link href="/login">Sign In</Link>
            </Button>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2.5 hover:bg-muted rounded-lg transition-smooth flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <form onSubmit={handleSearch} className="sm:hidden container-lg mb-3">
        <div className="flex items-center bg-input rounded-lg overflow-hidden border border-border">
          <Input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 bg-transparent placeholder:text-muted-foreground focus:ring-0"
          />
          <Button type="submit" size="sm" variant="ghost" className="rounded-none px-3">
            <Search className="w-4 h-4 text-primary" />
          </Button>
        </div>
      </form>

      {/* Category Navigation */}
      <nav className="border-t border-border overflow-x-auto scrollbar-hide">
        <div className="container-lg flex gap-6 py-2.5">
          <Link
            href="/"
            className="whitespace-nowrap text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
          >
            Home
          </Link>
          <Link
            href="/products?category=Electronics"
            className="whitespace-nowrap text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
          >
            Electronics
          </Link>
          <Link
            href="/products?category=Fashion"
            className="whitespace-nowrap text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
          >
            Fashion
          </Link>
          <Link
            href="/products?category=Sports%20%26%20Outdoors"
            className="whitespace-nowrap text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
          >
            Sports
          </Link>
          <Link
            href="/products?category=Books"
            className="whitespace-nowrap text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
          >
            Books
          </Link>
          <Link
            href="/products?category=Beauty%20%26%20Personal%20Care"
            className="whitespace-nowrap text-sm font-medium text-foreground hover:text-primary transition-colors py-1"
          >
            Beauty
          </Link>
        </div>
      </nav>
    </header>
  )
}
