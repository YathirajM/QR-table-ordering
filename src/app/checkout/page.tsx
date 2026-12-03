'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCart } from '@/components/cart/cart-context'
import { CartProvider } from '@/components/cart/cart-context'
import { Loader2, ChevronLeft, CreditCard, Truck, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

function CheckoutContent() {
  const router = useRouter()
  const { items, subtotal, tax, serviceCharge, discount, total, couponCode, clearCart, applyCoupon, removeCoupon } = useCart()
  const [customerName, setCustomerName] = useState('')
  const [tableNumber, setTableNumber] = useState('')
  const [specialNotes, setSpecialNotes] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'UPI' | 'CARD'>('CASH')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [couponInput, setCouponInput] = useState('')

  useEffect(() => {
    if (items.length === 0) {
      router.push('/')
    }
  }, [items.length, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!customerName.trim()) {
      setError('Please enter your name')
      return
    }

    if (!tableNumber.trim()) {
      setError('Please enter your table number')
      return
    }

    setLoading(true)

    try {
      // Get table ID from token in URL
      const tableToken = new URLSearchParams(window.location.search).get('tableToken')

      let tableId = ''
      if (tableToken) {
        const response = await fetch(`/api/qr/verify?token=${tableToken}`)
        if (response.ok) {
          const data = await response.json()
          tableId = data.table.id
        }
      }

      const orderData = {
        tableId: tableId || 'manual',
        items: items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          customizations: item.customizations,
        })),
        couponCode: couponCode || undefined,
        customerName: customerName.trim(),
        specialNotes: specialNotes.trim() || undefined,
        paymentMethod,
      }

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to place order')
      }

      clearCart()
      router.push(`/order/${result.order.id}?tableToken=${tableToken || ''}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place order')
    } finally {
      setLoading(false)
    }
  }

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    if (!code) return

    if (subtotal <= 0) {
      setError('Add items to cart before applying a coupon')
      return
    }

    // Apply the coupon with a placeholder discount until the server
    // recalculates it at order placement.
    applyCoupon(code, 0)
    setCouponInput('')
  }

  if (items.length === 0) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        <Link
          href={`/qr/${new URLSearchParams(window.location.search).get('tableToken')}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Menu
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Order Summary */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.productId + JSON.stringify(item.customizations)} className="flex gap-4">
                    <div className="relative h-16 w-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <Image
                        src={`https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200`}
                        alt={item.productName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium">{item.productName}</h4>
                      {item.customizations.length > 0 && (
                        <div className="text-xs text-muted-foreground">
                          {item.customizations.map((c, i) => (
                            <div key={i}>{c.name}: +₹{c.price}</div>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-muted-foreground">Qty: {item.quantity}</span>
                        <span className="font-medium">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="customerName">Your Name *</Label>
                      <Input
                        id="customerName"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="tableNumber">Table Number *</Label>
                      <Input
                        id="tableNumber"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        placeholder="e.g., 5"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="specialNotes">Special Instructions</Label>
                    <textarea
                      id="specialNotes"
                      value={specialNotes}
                      onChange={(e) => setSpecialNotes(e.target.value)}
                      placeholder="Any allergies, spice level preferences, etc."
                      className="w-full p-3 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Payment Method</Label>
                    <div className="flex gap-4 mt-2">
                      {(['CASH', 'UPI', 'CARD'] as const).map((method) => (
                        <label key={method} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method}
                            checked={paymentMethod === method}
                            onChange={() => setPaymentMethod(method)}
                            className="h-4 w-4 text-primary"
                          />
                          <span className="flex items-center gap-1">
                            {method === 'CASH' && <Truck className="h-4 w-4" />}
                            {method === 'UPI' && <CreditCard className="h-4 w-4" />}
                            {method === 'CARD' && <CreditCard className="h-4 w-4" />}
                            {method}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {couponCode ? (
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="text-green-700 font-medium">Coupon applied: {couponCode}</span>
                      <button
                        type="button"
                        onClick={() => {
                          removeCoupon()
                          setCouponInput('')
                        }}
                        className="text-green-700 hover:underline text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Enter coupon code"
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleApplyCoupon}
                        disabled={!couponInput.trim()}
                      >
                        Apply
                      </Button>
                    </div>
                  )}

                  {error && (
                    <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
                      {error}
                    </div>
                  )}

                  <Button type="submit" className="w-full" size="lg" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Placing Order...
                      </>
                    ) : (
                      <>
                        Place Order
                        <CheckCircle className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Price Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal ({items.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Tax (18%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Service Charge (8%)</span>
                  <span>₹{serviceCharge.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({couponCode})</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  Pay at counter after dining
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <CartProvider>
      <CheckoutContent />
    </CartProvider>
  )
}