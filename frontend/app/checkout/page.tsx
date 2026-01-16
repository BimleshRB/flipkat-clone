"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/hooks/useCart"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import type { Address } from "@/lib/types"
import { ArrowLeft, Check, CreditCard, IndianRupee, Smartphone, Building2, Wallet } from "lucide-react"
import Link from "next/link"

export default function CheckoutPage() {
  const router = useRouter()
  const { cart, clearCart } = useCart()
  const { user } = useAuth()
  const [step, setStep] = useState<"address" | "payment" | "review">("address")
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)

  const [address, setAddress] = useState<Address>({
    fullName: user?.name || "",
    phone: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  })

  const [paymentMethod, setPaymentMethod] = useState("credit_card")
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!user) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Please sign in to checkout</h1>
          <Button asChild>
            <Link href="/login">Go to Sign In</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h1>
          <Button asChild>
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    )
  }

  const validateAddress = () => {
    const newErrors: Record<string, string> = {}
    if (!address.fullName) newErrors.fullName = "Full name is required"
    if (!address.phone) newErrors.phone = "Phone is required"
    if (!/^[0-9]{10}$/.test(address.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Enter valid 10-digit phone"
    }
    if (!address.street) newErrors.street = "Street address is required"
    if (!address.city) newErrors.city = "City is required"
    if (!address.state) newErrors.state = "State is required"
    if (!address.postalCode) newErrors.postalCode = "Postal code is required"
    if (!/^\d{6}$/.test(address.postalCode)) {
      newErrors.postalCode = "Enter valid 6-digit postal code"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const orderId = `ORD-${Date.now()}`
      clearCart()
      router.push(`/order/payment?orderId=${orderId}`)
    } finally {
      setIsPlacingOrder(false)
    }
  }

  return (
    <div className="container-lg py-6">
      {/* Header */}
      <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-6 text-primary">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Checkout Form */}
        <div className="lg:col-span-2">
          <Tabs value={step} onValueChange={(value) => setStep(value as any)}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="address">Address</TabsTrigger>
              <TabsTrigger value="payment">Payment</TabsTrigger>
              <TabsTrigger value="review">Review</TabsTrigger>
            </TabsList>

            {/* Address Step */}
            <TabsContent value="address" className="mt-0">
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Shipping Address</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Full Name *</label>
                    <Input
                      type="text"
                      value={address.fullName}
                      onChange={(e) => {
                        setAddress({ ...address, fullName: e.target.value })
                        if (errors.fullName) setErrors({ ...errors, fullName: "" })
                      }}
                      placeholder="Enter your full name"
                      className={`rounded-lg ${errors.fullName ? "border-destructive" : ""}`}
                    />
                    {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Phone Number *</label>
                    <Input
                      type="tel"
                      value={address.phone}
                      onChange={(e) => {
                        setAddress({ ...address, phone: e.target.value })
                        if (errors.phone) setErrors({ ...errors, phone: "" })
                      }}
                      placeholder="+91 XXXXX XXXXX"
                      className={`rounded-lg ${errors.phone ? "border-destructive" : ""}`}
                    />
                    {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Street Address *</label>
                    <Input
                      type="text"
                      value={address.street}
                      onChange={(e) => {
                        setAddress({ ...address, street: e.target.value })
                        if (errors.street) setErrors({ ...errors, street: "" })
                      }}
                      placeholder="House no. / Building name"
                      className={`rounded-lg ${errors.street ? "border-destructive" : ""}`}
                    />
                    {errors.street && <p className="text-xs text-destructive mt-1">{errors.street}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">City *</label>
                      <Input
                        type="text"
                        value={address.city}
                        onChange={(e) => {
                          setAddress({ ...address, city: e.target.value })
                          if (errors.city) setErrors({ ...errors, city: "" })
                        }}
                        placeholder="City"
                        className={`rounded-lg ${errors.city ? "border-destructive" : ""}`}
                      />
                      {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">State *</label>
                      <Input
                        type="text"
                        value={address.state}
                        onChange={(e) => {
                          setAddress({ ...address, state: e.target.value })
                          if (errors.state) setErrors({ ...errors, state: "" })
                        }}
                        placeholder="State"
                        className={`rounded-lg ${errors.state ? "border-destructive" : ""}`}
                      />
                      {errors.state && <p className="text-xs text-destructive mt-1">{errors.state}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Postal Code *</label>
                      <Input
                        type="text"
                        value={address.postalCode}
                        onChange={(e) => {
                          setAddress({ ...address, postalCode: e.target.value.slice(0, 6) })
                          if (errors.postalCode) setErrors({ ...errors, postalCode: "" })
                        }}
                        placeholder="Postal Code"
                        maxLength={6}
                        className={`rounded-lg ${errors.postalCode ? "border-destructive" : ""}`}
                      />
                      {errors.postalCode && <p className="text-xs text-destructive mt-1">{errors.postalCode}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Country</label>
                      <Input type="text" value={address.country} disabled className="bg-muted rounded-lg" />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer p-3 border border-border rounded-lg hover:bg-muted transition-colors">
                    <Checkbox
                      checked={address.isDefault || false}
                      onChange={(checked) => setAddress({ ...address, isDefault: checked })}
                    />
                    <span className="text-sm font-medium text-foreground">Make this my default address</span>
                  </label>
                </div>

                <Button
                  onClick={() => {
                    if (validateAddress()) {
                      setStep("payment")
                    }
                  }}
                  className="w-full mt-6 bg-primary hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
                >
                  Continue to Payment
                </Button>
              </div>
            </TabsContent>

            {/* Payment Step */}
            <TabsContent value="payment" className="mt-0">
              <div className="bg-card rounded-lg border border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Payment Method</h2>

                <div className="space-y-3">
                  {[
                    { id: "credit_card", label: "Credit/Debit Card", icon: CreditCard },
                    { id: "upi", label: "UPI", icon: Smartphone },
                    { id: "net_banking", label: "Net Banking", icon: Building2 },
                    { id: "wallet", label: "Wallet", icon: Wallet },
                    { id: "cod", label: "Cash on Delivery", icon: IndianRupee },
                  ].map((method) => {
                    const Icon = method.icon
                    return (
                      <label
                        key={method.id}
                        className="flex items-center gap-3 p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
                        onClick={() => setPaymentMethod(method.id)}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={() => {}}
                          className="w-4 h-4"
                        />
                        <Icon className="w-5 h-5 text-primary" />
                        <span className="font-medium text-foreground">{method.label}</span>
                      </label>
                    )
                  })}
                </div>

                <div className="flex gap-3 mt-6">
                  <Button
                    variant="outline"
                    className="flex-1 border-2 rounded-lg bg-transparent"
                    onClick={() => setStep("address")}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep("review")}
                    className="flex-1 bg-primary hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
                  >
                    Review Order
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Review Step */}
            <TabsContent value="review" className="mt-0">
              <div className="bg-card rounded-lg border border-border p-6 space-y-6">
                {/* Address Review */}
                <div>
                  <h3 className="font-bold text-foreground mb-3">Delivery Address</h3>
                  <div className="bg-muted p-4 rounded-lg text-sm text-foreground space-y-1">
                    <p className="font-semibold">{address.fullName}</p>
                    <p>{address.street}</p>
                    <p>
                      {address.city}, {address.state} {address.postalCode}
                    </p>
                    <p>{address.country}</p>
                    <p className="pt-2 text-muted-foreground">Phone: {address.phone}</p>
                  </div>
                </div>

                {/* Payment Review */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-bold text-foreground mb-3">Payment Method</h3>
                  <div className="bg-muted p-4 rounded-lg text-sm text-foreground">
                    {paymentMethod === "credit_card" && "Credit/Debit Card"}
                    {paymentMethod === "upi" && "UPI"}
                    {paymentMethod === "net_banking" && "Net Banking"}
                    {paymentMethod === "wallet" && "Wallet"}
                    {paymentMethod === "cod" && "Cash on Delivery"}
                  </div>
                </div>

                {/* Order Items */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-bold text-foreground mb-3">Order Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-medium">₹{cart.subtotal.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (18%)</span>
                      <span className="font-medium">₹{cart.tax.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-success">
                      <span>Shipping</span>
                      <span className="font-medium">Free</span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between font-bold text-base">
                      <span>Total</span>
                      <span className="text-primary">₹{cart.total.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    className="flex-1 border-2 rounded-lg bg-transparent"
                    onClick={() => setStep("payment")}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handlePlaceOrder}
                    disabled={isPlacingOrder}
                    className="flex-1 bg-primary hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    {isPlacingOrder ? (
                      "Placing Order..."
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        Place Order
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg border border-border p-6 sticky top-24">
            <h2 className="text-lg font-bold text-foreground mb-4">Order Summary</h2>

            <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
              {cart.items.map((item) => (
                <div key={item.productId} className="flex justify-between text-sm border-b border-border pb-3">
                  <span className="text-foreground">×{item.quantity}</span>
                  <span className="font-medium">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>₹{cart.subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax</span>
                <span>₹{cart.tax.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm text-success">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t border-border">
                <span>Total</span>
                <span className="text-primary">₹{cart.total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
