'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, Printer, CheckCircle, Truck, ChefHat, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'
import { format } from 'date-fns'

interface OrderItem {
  id: string
  quantity: number
  price: number
  product: {
    name: string
    image: string | null
    isVeg: boolean
  }
  customizations: Array<{
    name: string
    price: number
  }>
  addOns: Array<{
    name: string
    price: number
    quantity: number
  }>
}

interface Order {
  id: string
  orderNumber: number
  status: string
  subtotal: number
  taxAmount: number
  discount: number
  serviceCharge: number
  total: number
  paymentMethod: string
  paymentStatus: string
  customerName: string | null
  customerPhone: string | null
  specialNotes: string | null
  createdAt: string
  readyAt: string | null
  servedAt: string | null
  completedAt: string | null
  table: {
    id: string
    name: string
    number: string
  }
  items: OrderItem[]
}

const statusSteps = [
  { key: 'PENDING', label: 'Order Placed', icon: CheckCircle },
  { key: 'ACCEPTED', label: 'Accepted', icon: CheckCircle2 },
  { key: 'PREPARING', label: 'Preparing', icon: ChefHat },
  { key: 'READY', label: 'Ready', icon: Truck },
  { key: 'SERVED', label: 'Served', icon: CheckCircle2 },
  { key: 'COMPLETED', label: 'Completed', icon: CheckCircle2 },
]

export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetchOrder()
    const interval = setInterval(fetchOrder, 10000)
    return () => clearInterval(interval)
  }, [])

  const fetchOrder = async () => {
    const { id } = await params
    try {
      const response = await fetch(`/api/orders/${id}`)
      if (!response.ok) throw new Error('Order not found')
      const data = await response.json()
      setOrder(data.order)
    } catch (err) {
      setError('Failed to load order')
    } finally {
      setLoading(false)
    }
  }

  const getCurrentStepIndex = () => {
    if (!order) return 0
    return statusSteps.findIndex(s => s.key === order.status)
  }

  const handlePrint = () => {
    window.print()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p>Loading order...</p>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <CardContent>
            <h2 className="text-2xl font-bold mb-4">Order Not Found</h2>
            <p className="text-muted-foreground mb-6">This order could not be found.</p>
            <Button onClick={() => router.push('/')}>Go to Home</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentStep = getCurrentStepIndex()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6">
        {/* Status Tracker */}
        <Card className="mb-6">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              {statusSteps.map((step, index) => (
                <div key={step.key} className="flex flex-col items-center flex-1 relative">
                  {index < statusSteps.length - 1 && (
                    <div className="absolute top-5 left-1/2 w-full h-1 -translate-x-1/2 z-0" />
                  )}
                  <div
                    className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full transition-all ${
                      index <= currentStep
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className={`text-xs font-medium mt-2 text-center ${
                    index <= currentStep ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Order #{order.orderNumber}</CardTitle>
                  <Badge variant={getStatusVariant(order.status)}>
                    {getStatusLabel(order.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Customer</p>
                    <p className="font-medium">{order.customerName || 'Walk-in'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Table</p>
                    <p className="font-medium">{order.table.name} ({order.table.number})</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Order Time</p>
                    <p className="font-medium">{format(new Date(order.createdAt), 'PPP p')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Payment</p>
                    <p className="font-medium flex items-center gap-1">
                      {order.paymentMethod === 'CASH' && <Truck className="h-4 w-4" />}
                      {order.paymentMethod === 'UPI' && <ChefHat className="h-4 w-4" />}
                      {order.paymentMethod === 'CARD' && <ChefHat className="h-4 w-4" />}
                      {order.paymentMethod}
                    </p>
                  </div>
                </div>

                {order.specialNotes && (
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground">Special Instructions</p>
                    <p>{order.specialNotes}</p>
                  </div>
                )}

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-3">Items</h4>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="relative h-14 w-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                          {item.product.image ? (
                            <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <span className="text-xl">{item.product.isVeg ? '🥗' : '🍗'}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium">{item.product.name}</h5>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                          {(item.customizations?.length || item.addOns?.length) && (
                            <div className="text-xs text-muted-foreground mt-1">
                              {item.customizations?.map((c, i) => (
                                <div key={i}>{c.name}: +₹{c.price}</div>
                              ))}
                              {item.addOns?.map((a, i) => (
                                <div key={i}>{a.name} x{a.quantity}: +₹{a.price * a.quantity}</div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Receipt / Price Breakdown */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Receipt
                  <Button variant="ghost" size="icon" onClick={handlePrint}>
                    <Printer className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center text-sm text-muted-foreground">
                  <p className="font-bold">THE URBAN PLATE</p>
                  <p>123 Restaurant Street, Food District</p>
                  <p>GSTIN: 27ABCDE1234F1Z5</p>
                </div>

                <div className="border-t border-b py-3">
                  <div className="flex justify-between text-sm">
                    <span>Order #{order.orderNumber}</span>
                    <span>{format(new Date(order.createdAt), 'PP p')}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span>Table: {order.table.number}</span>
                    <span>{order.customerName || 'Walk-in'}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal ({order.items.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
                    <span>₹{order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Tax (18%)</span>
                    <span>₹{order.taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Service Charge (8%)</span>
                    <span>₹{order.serviceCharge.toFixed(2)}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-₹{order.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>₹{order.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t pt-3 text-center text-sm text-muted-foreground">
                  <p>Thank you for dining with us!</p>
                  <p>Visit again</p>
                </div>

                <Button className="w-full mt-4" onClick={handlePrint}>
                  <Printer className="h-4 w-4 mr-2" />
                  Print Receipt
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

function getStatusVariant(status: string): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (status) {
    case 'PENDING':
    case 'ACCEPTED':
      return 'secondary'
    case 'PREPARING':
    case 'READY':
      return 'default'
    case 'SERVED':
    case 'COMPLETED':
      return 'default'
    case 'CANCELLED':
      return 'destructive'
    default:
      return 'outline'
  }
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    PENDING: 'Pending',
    ACCEPTED: 'Accepted',
    PREPARING: 'Preparing',
    READY: 'Ready',
    SERVED: 'Served',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled',
  }
  return labels[status] || status
}