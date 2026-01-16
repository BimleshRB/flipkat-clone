"use client"

import { Heart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MOCK_PRODUCTS } from "@/lib/mock-data"
import { ProductCard } from "@/components/product-card"
import { useState } from "react"
import { useCart } from "@/hooks/useCart"

export default function WishlistPage() {
  const { addToCart } = useCart()
  const [wishlistItems] = useState([MOCK_PRODUCTS[0], MOCK_PRODUCTS[2]])

  const handleAddToCart = (productId: string) => {
    const product = MOCK_PRODUCTS.find((p) => p.id === productId)
    if (product) {
      addToCart(productId, 1, product.price)
    }
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground mb-6">Start adding products to your wishlist</p>
          <Button asChild size="lg">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container-lg py-6">
      <h1 className="text-3xl font-bold text-foreground mb-2">My Wishlist</h1>
      <p className="text-muted-foreground mb-8">{wishlistItems.length} items in your wishlist</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {wishlistItems.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>
    </div>
  )
}
