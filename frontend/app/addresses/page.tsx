"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, MapPin, Trash2, Edit2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"

interface SavedAddress {
  id: string
  type: "home" | "work" | "other"
  fullName: string
  phone: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault: boolean
}

export default function AddressesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [addresses, setAddresses] = useState<SavedAddress[]>([
    {
      id: "1",
      type: "home",
      fullName: "John Doe",
      phone: "+91 98765 43210",
      street: "123 Main St, Apt 4B",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400001",
      country: "India",
      isDefault: true,
    },
    {
      id: "2",
      type: "work",
      fullName: "John Doe",
      phone: "+91 98765 43210",
      street: "456 Business Ave",
      city: "Bangalore",
      state: "Karnataka",
      postalCode: "560001",
      country: "India",
      isDefault: false,
    },
  ])

  if (!user) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Please sign in to manage addresses</h1>
          <Button asChild>
            <Link href="/login">Go to Sign In</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleDelete = (id: string) => {
    setAddresses(addresses.filter((addr) => addr.id !== id))
  }

  const handleSetDefault = (id: string) => {
    setAddresses(
      addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    )
  }

  const getAddressTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1)
  }

  return (
    <div className="container-lg py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Saved Addresses</h1>
          <p className="text-muted-foreground mt-1">Manage your delivery addresses</p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary-light text-white rounded-lg">
          <Link href="/addresses/new" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add New Address
          </Link>
        </Button>
      </div>

      {/* Addresses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {addresses.length === 0 ? (
          <div className="col-span-full py-12 text-center">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No saved addresses yet</p>
            <Button asChild className="bg-primary hover:bg-primary-light text-white">
              <Link href="/addresses/new">Add Your First Address</Link>
            </Button>
          </div>
        ) : (
          addresses.map((address) => (
            <Card key={address.id} className="p-6 border-2 border-border hover:border-primary transition-colors">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-foreground">{getAddressTypeLabel(address.type)}</h3>
                    {address.isDefault && (
                      <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{address.fullName}</p>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                    <Link href={`/addresses/${address.id}`}>
                      <Edit2 className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:bg-destructive/10"
                    onClick={() => handleDelete(address.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Address Details */}
              <div className="space-y-1 mb-4">
                <p className="text-sm text-foreground">{address.street}</p>
                <p className="text-sm text-foreground">
                  {address.city}, {address.state} {address.postalCode}
                </p>
                <p className="text-sm text-foreground">{address.country}</p>
                <p className="text-sm text-muted-foreground pt-2">Phone: {address.phone}</p>
              </div>

              {/* Action */}
              {!address.isDefault && (
                <Button
                  onClick={() => handleSetDefault(address.id)}
                  variant="outline"
                  size="sm"
                  className="w-full border-primary text-primary hover:bg-primary/10"
                >
                  Set as Default
                </Button>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
