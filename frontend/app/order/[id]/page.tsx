"use client"

import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Check, Truck, Package } from "lucide-react"
import Link from "next/link"

export default function OrderConfirmationPage() {
  const params = useParams()
  const orderId = params.id as string

  const order = {
    id: orderId,
    date: new Date().toLocaleDateString("en-IN"),
    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN"),
    totalAmount: 2408,
    items: [
      { name: "Premium Wireless Headphones", quantity: 1, price: 4999 },
      { name: "Phone Screen Protector", quantity: 2, price: 299 },
    ],
  }

  return (
    <div className="container-lg py-12">
      {/* Success Message */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-10 h-10 text-success" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Order Confirmed!</h1>
        <p className="text-lg text-muted-foreground">Thank you for your purchase</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order ID */}
          <div className="bg-card rounded-lg shadow-elevation-1 p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Order Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                <p className="font-mono font-bold text-foreground">{orderId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Order Date</p>
                <p className="font-semibold text-foreground">{order.date}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-card rounded-lg shadow-elevation-1 p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Delivery Status</h2>
            <div className="space-y-4">
              {[
                { label: "Order Confirmed", icon: Check, completed: true },
                { label: "Processing", icon: Package, completed: true },
                { label: "Shipped", icon: Truck, completed: false },
                { label: "Delivered", icon: Check, completed: false },
              ].map((step, idx) => {
                const Icon = step.icon
                return (
                  <div key={idx} className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.completed ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </p>
                      {step.completed && idx === 1 && <p className="text-sm text-muted-foreground">In progress</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Items Ordered */}
          <div className="bg-card rounded-lg shadow-elevation-1 p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Items Ordered</h2>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-semibold text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-foreground">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg shadow-elevation-1 p-6 sticky top-24">
            <h2 className="text-lg font-bold text-foreground mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">₹2200</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (18%)</span>
                <span className="font-medium text-foreground">₹396</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-success">Free</span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span className="font-bold text-foreground">Total Amount</span>
              <span className="font-bold text-primary text-lg">₹{order.totalAmount.toLocaleString("en-IN")}</span>
            </div>

            <div className="space-y-2 mb-6 p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Estimated Delivery</p>
              <p className="font-bold text-foreground">{order.estimatedDelivery}</p>
            </div>

            <div className="space-y-2">
              <Button asChild className="w-full bg-primary hover:bg-blue-700 transition-colors">
                <Link href={`/orders`}>Track Order</Link>
              </Button>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </div>

            {/* Help */}
            <div className="mt-6 p-4 bg-muted rounded-lg text-center text-sm text-muted-foreground">
              <p className="mb-2">Need help with your order?</p>
              <Link href="#" className="text-primary hover:underline">
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
