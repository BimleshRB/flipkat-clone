"use client"

import type React from "react"

import { useState, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CreditCard, Lock, CheckCircle } from "lucide-react"
import Link from "next/link"

function PaymentContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const orderId = searchParams.get("orderId") || ""

  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [nameOnCard, setNameOnCard] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validatePaymentForm = () => {
    const newErrors: Record<string, string> = {}

    if (!cardNumber || cardNumber.replace(/\s/g, "").length !== 16) {
      newErrors.cardNumber = "Enter a valid 16-digit card number"
    }
    if (!expiryDate || !expiryDate.match(/^\d{2}\/\d{2}$/)) {
      newErrors.expiryDate = "Use MM/YY format"
    }
    if (!cvv || cvv.length !== 3) {
      newErrors.cvv = "Enter a valid 3-digit CVV"
    }
    if (!nameOnCard.trim()) {
      newErrors.nameOnCard = "Name on card is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validatePaymentForm()) return

    setIsProcessing(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    setPaymentSuccess(true)

    setTimeout(() => {
      router.push(`/order/${orderId}`)
    }, 3000)
  }

  if (paymentSuccess) {
    return (
      <div className="container-lg py-12 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-foreground mb-2">Payment Successful!</h1>
          <p className="text-muted-foreground mb-6">
            Your order has been placed successfully. Redirecting to order details...
          </p>
          <Button asChild>
            <Link href={`/order/${orderId}`}>View Order Details</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container-lg py-12">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-2">Secure Payment</h1>
        <p className="text-muted-foreground mb-8">Complete your payment to finalize your order</p>

        <form onSubmit={handlePayment} className="bg-card rounded-lg border border-border p-8 space-y-6">
          {/* Card Number */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Card Number</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                value={cardNumber}
                onChange={(e) => {
                  let value = e.target.value.replace(/\s/g, "")
                  value = value.slice(0, 16)
                  value = value.replace(/(\d{4})/g, "$1 ").trim()
                  setCardNumber(value)
                  if (errors.cardNumber) setErrors({ ...errors, cardNumber: "" })
                }}
                placeholder="1234 5678 9012 3456"
                className={`pl-10 rounded-lg font-mono tracking-widest ${errors.cardNumber ? "border-destructive" : ""}`}
              />
            </div>
            {errors.cardNumber && <p className="text-xs text-destructive mt-1">{errors.cardNumber}</p>}
          </div>

          {/* Name on Card */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Name on Card</label>
            <Input
              type="text"
              value={nameOnCard}
              onChange={(e) => {
                setNameOnCard(e.target.value.toUpperCase())
                if (errors.nameOnCard) setErrors({ ...errors, nameOnCard: "" })
              }}
              placeholder="JOHN DOE"
              className={`rounded-lg ${errors.nameOnCard ? "border-destructive" : ""}`}
            />
            {errors.nameOnCard && <p className="text-xs text-destructive mt-1">{errors.nameOnCard}</p>}
          </div>

          {/* Expiry and CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Expiry Date</label>
              <Input
                type="text"
                value={expiryDate}
                onChange={(e) => {
                  let value = e.target.value.replace(/\D/g, "").slice(0, 4)
                  if (value.length >= 2) {
                    value = value.slice(0, 2) + "/" + value.slice(2)
                  }
                  setExpiryDate(value)
                  if (errors.expiryDate) setErrors({ ...errors, expiryDate: "" })
                }}
                placeholder="MM/YY"
                className={`rounded-lg font-mono ${errors.expiryDate ? "border-destructive" : ""}`}
              />
              {errors.expiryDate && <p className="text-xs text-destructive mt-1">{errors.expiryDate}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">CVV</label>
              <div className="relative">
                <Lock className="absolute right-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  type="password"
                  value={cvv}
                  onChange={(e) => {
                    setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))
                    if (errors.cvv) setErrors({ ...errors, cvv: "" })
                  }}
                  placeholder="123"
                  maxLength={3}
                  className={`rounded-lg font-mono pr-10 ${errors.cvv ? "border-destructive" : ""}`}
                />
              </div>
              {errors.cvv && <p className="text-xs text-destructive mt-1">{errors.cvv}</p>}
            </div>
          </div>

          {/* Security Info */}
          <div className="bg-muted p-4 rounded-lg flex items-start gap-2">
            <Lock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground">
              Your payment information is encrypted and secure. We never store full card details.
            </p>
          </div>

          {/* Payment Button */}
          <Button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-primary hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            {isProcessing ? "Processing Payment..." : "Pay Now"}
          </Button>

          {/* Back Link */}
          <p className="text-center text-sm text-muted-foreground">
            <Button asChild variant="link" className="text-primary">
              <Link href="/cart">Back to Cart</Link>
            </Button>
          </p>
        </form>
      </div>
    </div>
  )
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="container-lg py-12">Loading...</div>}>
      <PaymentContent />
    </Suspense>
  )
}
