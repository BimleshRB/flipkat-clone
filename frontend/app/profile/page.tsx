"use client"

import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { useState } from "react"

export default function ProfilePage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
  })

  if (!user) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Please sign in to view your profile</h1>
          <Button asChild>
            <Link href="/login">Go to Sign In</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container-lg py-6">
      <h1 className="text-3xl font-bold text-foreground mb-8">Profile & Settings</h1>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="addresses">Addresses</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-6">Personal Information</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Full Name</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled
                  className="bg-muted"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <Button className="bg-primary hover:bg-blue-700 transition-colors">Save Changes</Button>
            </div>
          </Card>
        </TabsContent>

        {/* Addresses Tab */}
        <TabsContent value="addresses">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">Saved Addresses</h2>
              <Button asChild variant="outline" size="sm">
                <Link href="/addresses/new">Add New Address</Link>
              </Button>
            </div>

            <div className="space-y-4">
              {[
                {
                  id: 1,
                  type: "Home",
                  name: "John Doe",
                  street: "123 Main St, Apt 4B",
                  city: "Mumbai",
                  state: "Maharashtra",
                  postal: "400001",
                  isDefault: true,
                },
                {
                  id: 2,
                  type: "Work",
                  name: "John Doe",
                  street: "456 Business Ave",
                  city: "Bangalore",
                  state: "Karnataka",
                  postal: "560001",
                  isDefault: false,
                },
              ].map((address) => (
                <div key={address.id} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{address.type}</h3>
                      <p className="text-sm text-foreground mb-1">{address.name}</p>
                      <p className="text-sm text-muted-foreground mb-1">{address.street}</p>
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.state} {address.postal}
                      </p>
                      {address.isDefault && (
                        <span className="inline-block mt-2 px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">
                          Default
                        </span>
                      )}
                    </div>
                    <div className="space-y-1">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive">
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
