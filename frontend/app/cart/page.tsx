"use client"

import { useCart } from "@/hooks/useCart"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { MOCK_PRODUCTS, generateMockProducts } from "@/lib/mock-data"
import { useState } from "react"

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart()
  const { user } = useAuth()
  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)

  // Get product details
  const allProducts = [...MOCK_PRODUCTS, ...generateMockProducts(100).slice(MOCK_PRODUCTS.length)]
  const cartItemsWithDetails = cart.items.map((item) => ({
    ...item,
    product: allProducts.find((p) => p.id === item.productId),
  }))

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      setAppliedPromo(promoCode)
      setPromoCode("")
    }
  }

  if (cart.items.length === 0) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h1 className="text-3xl font-bold text-foreground mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Start shopping to add items to your cart</p>
          <Button asChild size="lg">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container-lg py-6">
      <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-lg shadow-elevation-1 overflow-hidden">
            {cartItemsWithDetails.map((item, idx) => (
              <div
                key={item.productId}
                className={`p-6 flex gap-4 ${idx !== cartItemsWithDetails.length - 1 ? "border-b border-border" : ""}`}
              >
                {/* Product Image */}
                <Link
                  href={`/product/${item.productId}`}
                  className="flex-shrink-0 w-24 h-24 bg-muted rounded-lg overflow-hidden hover:opacity-80 transition-opacity"
                >
                  <img
                    src={item.product?.image || "/placeholder.svg"}
                    alt={item.product?.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <Link href={`/product/${item.productId}`} className="hover:text-primary transition-colors">
                    <h3 className="font-semibold text-foreground mb-1">{item.product?.name}</h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mb-2">{item.product?.seller.name}</p>

                  {/* Price */}
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-primary">₹{item.price.toLocaleString("en-IN")}</span>
                    {item.product?.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">
                        ₹{item.product.originalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity & Remove */}
                <div className="flex flex-col justify-between items-end">
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-1 hover:bg-muted rounded transition-colors text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>

                  {/* Quantity Controls */}
                  <div className="flex items-center border border-border rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="px-2 py-1 hover:bg-muted disabled:opacity-50 transition-colors"
                      disabled={item.quantity === 1}
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-1 font-semibold text-foreground">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="px-2 py-1 hover:bg-muted transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg shadow-elevation-1 p-6 sticky top-24 space-y-4">
            <h2 className="text-xl font-bold text-foreground">Price Details</h2>

            {/* Promo Code */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Promo Code</label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={appliedPromo !== null}
                />
                {!appliedPromo && (
                  <Button onClick={handleApplyPromo} variant="outline" size="sm">
                    Apply
                  </Button>
                )}
              </div>
              {appliedPromo && (
                <div className="text-sm text-success font-medium flex items-center justify-between">
                  <span>Promo applied: {appliedPromo}</span>
                  <button onClick={() => setAppliedPromo(null)} className="text-xs hover:underline">
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-border pt-4 space-y-3">
              {/* Price Breakdown */}
              <div className="flex justify-between text-sm">
                <span className="text-foreground">Subtotal</span>
                <span className="text-foreground font-medium">₹{cart.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground">Tax (18% GST)</span>
                <span className="text-foreground font-medium">₹{cart.tax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground">Shipping</span>
                <span className="text-success font-medium">Free</span>
              </div>

              <div className="border-t border-border pt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-foreground">Total Amount</span>
                  <span className="font-bold text-primary text-lg">₹{cart.total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-4">
              {user ? (
                <Button asChild size="lg" className="w-full bg-primary hover:bg-blue-700">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>
              ) : (
                <Button asChild size="lg" className="w-full bg-primary hover:bg-blue-700">
                  <Link href="/login">Sign In to Checkout</Link>
                </Button>
              )}
              <Button asChild variant="outline" size="lg" className="w-full bg-transparent">
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="bg-muted p-3 rounded-lg text-center text-xs text-muted-foreground space-y-1">
              <p>✓ Secure Checkout</p>
              <p>✓ 100% Payment Protection</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
