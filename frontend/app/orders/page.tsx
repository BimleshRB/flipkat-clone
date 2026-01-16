"use client"

// User orders/order history page

import { useState } from "react"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, Clock, Check } from "lucide-react"
import Link from "next/link"

// Mock orders data
const MOCK_ORDERS = [
  {
    id: "ORD-1704067200000",
    date: "2025-01-10",
    status: "delivered",
    total: 2408,
    items: 2,
    itemsName: "Wireless Headphones, Phone Protector",
    estimatedDelivery: "2025-01-15",
  },
  {
    id: "ORD-1703980800000",
    date: "2025-01-05",
    status: "shipped",
    total: 5999,
    items: 1,
    itemsName: '55" 4K Smart TV',
    estimatedDelivery: "2025-01-20",
  },
  {
    id: "ORD-1703548800000",
    date: "2024-12-26",
    status: "delivered",
    total: 899,
    items: 1,
    itemsName: "Natural Face Moisturizer",
    estimatedDelivery: "2024-12-30",
  },
  {
    id: "ORD-1703117800000",
    date: "2024-12-21",
    status: "cancelled",
    total: 1299,
    items: 1,
    itemsName: "Yoga Mat",
    estimatedDelivery: "2024-12-26",
  },
]

export default function OrdersPage() {
  const { user } = useAuth()
  const [selectedStatus, setSelectedStatus] = useState<string>("all")

  if (!user) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Please sign in to view your orders</h1>
          <Button asChild>
            <Link href="/login">Go to Sign In</Link>
          </Button>
        </div>
      </div>
    )
  }

  const filteredOrders =
    selectedStatus === "all" ? MOCK_ORDERS : MOCK_ORDERS.filter((order) => order.status === selectedStatus)

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; icon: any; label: string }> = {
      pending: { bg: "bg-accent/10", text: "text-accent", icon: Clock, label: "Pending" },
      confirmed: { bg: "bg-secondary/10", text: "text-secondary-foreground", icon: Check, label: "Confirmed" },
      shipped: { bg: "bg-primary/10", text: "text-primary", icon: Package, label: "Shipped" },
      delivered: { bg: "bg-success/10", text: "text-success", icon: Check, label: "Delivered" },
      cancelled: { bg: "bg-destructive/10", text: "text-destructive", icon: Package, label: "Cancelled" },
    }
    return badges[status] || badges.pending
  }

  return (
    <div className="container-lg py-6">
      <h1 className="text-3xl font-bold text-foreground mb-2">My Orders</h1>
      <p className="text-muted-foreground mb-8">Track and manage all your orders</p>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="delivered">Delivered</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Orders List */}
      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const badge = getStatusBadge(order.status)
            const Icon = badge.icon

            return (
              <Link key={order.id} href={`/order/${order.id}`}>
                <div className="bg-card rounded-lg shadow-elevation-1 hover:shadow-elevation-2 transition-shadow p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-center cursor-pointer">
                  {/* Order ID & Date */}
                  <div>
                    <p className="text-sm text-muted-foreground">Order ID</p>
                    <p className="font-mono font-bold text-foreground text-sm mb-2">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.date}</p>
                  </div>

                  {/* Items */}
                  <div>
                    <p className="text-sm text-muted-foreground">Items</p>
                    <p className="font-semibold text-foreground text-sm line-clamp-1">{order.itemsName}</p>
                    <p className="text-xs text-muted-foreground">{order.items} item(s)</p>
                  </div>

                  {/* Status */}
                  <div>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${badge.bg}`}>
                      <Icon className={`w-4 h-4 ${badge.text}`} />
                      <span className={`text-sm font-semibold ${badge.text}`}>{badge.label}</span>
                    </div>
                  </div>

                  {/* Total Amount */}
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="font-bold text-primary text-lg">₹{order.total.toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-card rounded-lg">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h2 className="text-xl font-bold text-foreground mb-2">No orders found</h2>
          <p className="text-muted-foreground mb-6">You haven't placed any orders yet</p>
          <Button asChild>
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
