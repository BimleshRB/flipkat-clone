"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/hooks/useAuth"

interface AddressForm {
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

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
]

export default function NewAddressPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState<AddressForm>({
    type: "home",
    fullName: user?.name || "",
    phone: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    isDefault: false,
  })

  if (!user) {
    return (
      <div className="container-lg py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Please sign in to add address</h1>
          <Button asChild>
            <Link href="/login">Go to Sign In</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.street ||
      !formData.city ||
      !formData.state ||
      !formData.postalCode
    ) {
      setError("Please fill in all required fields")
      return
    }

    if (!/^\d{6}$/.test(formData.postalCode)) {
      setError("Please enter a valid 6-digit postal code")
      return
    }

    if (!/^[0-9]{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      setError("Please enter a valid 10-digit phone number")
      return
    }

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))
      router.push("/addresses")
    } catch (err) {
      setError("Failed to save address. Please try again.")
      console.error("Error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container-lg py-8">
      {/* Back Button */}
      <Button variant="ghost" size="sm" onClick={() => router.back()} className="mb-6 text-primary hover:bg-primary/10">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Addresses
      </Button>

      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Add New Address</h1>
        <p className="text-muted-foreground mb-8">Fill in your delivery address details</p>

        <Card className="p-8 border-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive rounded-lg text-destructive text-sm">
                {error}
              </div>
            )}

            {/* Address Type */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-3">Address Type</label>
              <div className="flex gap-4">
                {["home", "work", "other"].map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-2 cursor-pointer p-3 border-2 border-border rounded-lg hover:border-primary transition-colors"
                    onClick={() => setFormData({ ...formData, type: type as "home" | "work" | "other" })}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={type}
                      checked={formData.type === type}
                      onChange={() => {}}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="font-medium text-foreground capitalize">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Full Name *</label>
              <Input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Enter your full name"
                className="rounded-lg"
                required
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Phone Number *</label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="rounded-lg"
                required
              />
              <p className="text-xs text-muted-foreground mt-1">10-digit mobile number</p>
            </div>

            {/* Street Address */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Street Address *</label>
              <Input
                type="text"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                placeholder="House no. / Building name / Street address"
                className="rounded-lg"
                required
              />
            </div>

            {/* City and State */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">City *</label>
                <Input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Enter city name"
                  className="rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">State *</label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                >
                  <option value="">Select a state</option>
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Postal Code and Country */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Postal Code *</label>
                <Input
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value.slice(0, 6) })}
                  placeholder="6-digit postal code"
                  maxLength={6}
                  className="rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Country</label>
                <Input
                  type="text"
                  value={formData.country}
                  disabled
                  className="bg-muted rounded-lg cursor-not-allowed"
                />
              </div>
            </div>

            {/* Default Address Checkbox */}
            <label className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-lg hover:bg-muted transition-colors">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="w-4 h-4 cursor-pointer"
              />
              <span className="text-sm font-medium text-foreground">Make this my default address</span>
            </label>

            {/* Submit Buttons */}
            <div className="flex gap-3 pt-4 border-t border-border">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-2 border-border rounded-lg hover:bg-muted bg-transparent"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-primary hover:bg-primary-light text-white rounded-lg font-semibold"
              >
                {isLoading ? "Saving..." : "Save Address"}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
