"use client"

// Product card component for displaying products in grid

import { Star, Heart, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/types"
import { useState } from "react"

interface ProductCardProps {
  product: Product
  onAddToCart?: (productId: string) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-card rounded-lg shadow-elevation-1 hover:shadow-elevation-2 transition-shadow overflow-hidden h-full flex flex-col group">
        {/* Product Image */}
        <div className="relative bg-muted overflow-hidden aspect-square">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground px-2 py-1 rounded font-bold text-sm">
              {discount}% off
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsWishlisted(!isWishlisted)
            }}
            className="absolute top-3 left-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            <Heart
              className={`w-5 h-5 ${isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
            />
          </button>
        </div>

        {/* Product Details */}
        <div className="flex-1 flex flex-col p-3">
          <h3 className="font-semibold text-foreground line-clamp-2 text-sm mb-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Seller Info */}
          <p className="text-xs text-muted-foreground mb-2">{product.seller.name}</p>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-lg font-bold text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm font-semibold text-foreground ml-1">{product.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          {/* Stock Status */}
          <p
            className={`text-xs font-semibold mb-3 ${
              product.stock > 10 ? "text-success" : product.stock > 0 ? "text-accent" : "text-destructive"
            }`}
          >
            {product.stock > 10
              ? `${product.stock} in stock`
              : product.stock > 0
                ? `Only ${product.stock} left`
                : "Out of stock"}
          </p>

          {/* Add to Cart Button */}
          <Button
            onClick={(e) => {
              e.preventDefault()
              onAddToCart?.(product.id)
            }}
            disabled={product.stock === 0}
            size="sm"
            className="w-full mt-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Add to Cart</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </div>
    </Link>
  )
}
