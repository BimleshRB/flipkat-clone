"use client"

// Seller/Store Owner dashboard page

import { useAuth } from "@/hooks/useAuth"
import { isStoreOwner } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Package, ShoppingCart, DollarSign, Star } from "lucide-react"
import Link from "next/link"

export default function SellerDashboard() {
  const { user } = useAuth()

  if (!isStoreOwner(user)) {
    return (
      <div className="container-lg py-12 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
        <p className="text-muted-foreground mb-4">You need seller privileges to access this page</p>
        <Button asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container-lg py-6">
      <h1 className="text-3xl font-bold text-foreground mb-2">Seller Dashboard</h1>
      <p className="text-muted-foreground mb-8">Manage your store and products</p>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Active Products",
            value: "152",
            icon: Package,
            color: "bg-blue-500/10 text-blue-600",
          },
          {
            label: "Total Sales",
            value: "₹5.2L",
            icon: DollarSign,
            color: "bg-green-500/10 text-green-600",
          },
          {
            label: "Total Orders",
            value: "245",
            icon: ShoppingCart,
            color: "bg-purple-500/10 text-purple-600",
          },
          {
            label: "Store Rating",
            value: "4.8",
            icon: Star,
            color: "bg-orange-500/10 text-orange-600",
          },
        ].map((kpi, idx) => {
          const Icon = kpi.icon
          return (
            <Card key={idx} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">{kpi.label}</p>
                  <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${kpi.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Management Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Product Management</h2>
          <div className="space-y-2">
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/seller/products">My Products</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/seller/products/new">Add New Product</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/seller/inventory">Manage Inventory</Link>
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Orders & Analytics</h2>
          <div className="space-y-2">
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/seller/orders">Fulfillment Orders</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/seller/analytics">Analytics</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/seller/reviews">Customer Reviews</Link>
            </Button>
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Order ID</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Product</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Amount</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "ORD-001", product: "Wireless Headphones", amount: "₹4,999", status: "Shipped" },
                { id: "ORD-002", product: "Phone Protector", amount: "₹299", status: "Delivered" },
                { id: "ORD-003", product: "Wireless Headphones", amount: "₹4,999", status: "Processing" },
              ].map((order, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted transition-colors">
                  <td className="py-3 px-4 font-mono text-foreground">{order.id}</td>
                  <td className="py-3 px-4 text-foreground">{order.product}</td>
                  <td className="py-3 px-4 text-foreground font-semibold">{order.amount}</td>
                  <td className="py-3 px-4">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
