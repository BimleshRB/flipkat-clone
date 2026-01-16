"use client"

// Admin dashboard page

import { useAuth } from "@/hooks/useAuth"
import { isAdmin } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Package, ShoppingCart, DollarSign, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const { user } = useAuth()

  if (!isAdmin(user)) {
    return (
      <div className="container-lg py-12 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">Access Denied</h1>
        <p className="text-muted-foreground mb-4">You need admin privileges to access this page</p>
        <Button asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container-lg py-6">
      <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
      <p className="text-muted-foreground mb-8">Manage your e-commerce platform</p>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Users",
            value: "1,542",
            change: "+12%",
            icon: Users,
            color: "bg-blue-500/10 text-blue-600",
          },
          {
            label: "Total Orders",
            value: "3,204",
            change: "+23%",
            icon: ShoppingCart,
            color: "bg-green-500/10 text-green-600",
          },
          {
            label: "Total Revenue",
            value: "₹12.5L",
            change: "+18%",
            icon: DollarSign,
            color: "bg-purple-500/10 text-purple-600",
          },
          {
            label: "Active Products",
            value: "542",
            change: "+5%",
            icon: Package,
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
                  <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" />
                    {kpi.change} this month
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${kpi.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Admin Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Management</h2>
          <div className="space-y-2">
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/users">Manage Users</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/orders">View All Orders</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/products">Manage Products</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/categories">Manage Categories</Link>
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Reports</h2>
          <div className="space-y-2">
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/analytics">Analytics</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/sales">Sales Report</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/inventory">Inventory Report</Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start bg-transparent">
              <Link href="/admin/sellers">Seller Performance</Link>
            </Button>
          </div>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card className="p-6">
        <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          <ShoppingCart className="w-5 h-5" />
          Recent Orders
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Order ID</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Customer</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Amount</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "ORD-001", customer: "John Doe", amount: "₹2,408", status: "Delivered" },
                { id: "ORD-002", customer: "Jane Smith", amount: "₹5,999", status: "Shipped" },
                { id: "ORD-003", customer: "Mike Johnson", amount: "₹899", status: "Processing" },
              ].map((order, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted transition-colors">
                  <td className="py-3 px-4 font-mono text-foreground">{order.id}</td>
                  <td className="py-3 px-4 text-foreground">{order.customer}</td>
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
