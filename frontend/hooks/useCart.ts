"use client"

// Custom hook for cart state management

import { useState, useCallback, useEffect } from "react"
import type { Cart, CartItem } from "@/lib/types"

interface UseCartReturn {
  cart: Cart
  addToCart: (productId: string, quantity: number, price: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

const TAX_RATE = 0.18 // 18% GST

function calculateCart(items: CartItem[]): Omit<Cart, "items"> {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const tax = Math.round(subtotal * TAX_RATE)
  const total = subtotal + tax

  return { subtotal, tax, total }
}

export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("shophub-cart")
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {
        // Ignore parse errors
      }
    }
    setIsHydrated(true)
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("shophub-cart", JSON.stringify(items))
    }
  }, [items, isHydrated])

  const cart: Cart = {
    items,
    ...calculateCart(items),
  }

  const addToCart = useCallback((productId: string, quantity: number, price: number) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId)
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }
      return [...prev, { productId, quantity, price }]
    })
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId))
  }, [])

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId)
        return
      }
      setItems((prev) => prev.map((item) => (item.productId === productId ? { ...item, quantity } : item)))
    },
    [removeFromCart],
  )

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
}
