'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ChefHat,
  Clock,
  CheckCircle,
  AlertCircle,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { format } from 'date-fns'
import { useSound } from '@/hooks/use-sound'

interface OrderItem {
  id: string
  quantity: number
  price: number
  product: { name: string; isVeg: boolean }
  customizations: Array<{ name: string; price: number }>
  addOns: Array<{ name: string; price: number; quantity: number }>
}

interface Order {
  id: string
  orderNumber: number
  status: string
  total: number
  createdAt: string
  customerName: string | null
  table: { name: string; number: string }
  items: OrderItem[]
  specialNotes: string | null
}

const statusFlow = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'SERVED']

export default function KDSPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const { play } = useSound()

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/admin/kds')
      if (response.ok) {
        const data = await response.json()
        const newOrders = data.orders

        // Check for new orders to play sound
        if (orders.length > 0 && newOrders.length > orders.length) {
          const existingIds = new Set(orders.map(o => o.id))
          const hasNewOrder = newOrders.some((o: Order) => !existingIds.has(o.id))
          if (hasNewOrder && soundEnabled) {
            play('new-order')
          }
        }

        setOrders(newOrders)
      }
    } catch (error) {
      console.error('KDS fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      if (response.ok) {
        fetchOrders()
      }
    } catch (error) {
      console.error('Status update error:', error)
    }
  }

  const getNextStatus = (currentStatus: string) => {
    const currentIndex = statusFlow.indexOf(currentStatus)
    if (currentIndex >= 0 && currentIndex < statusFlow.length - 1) {
      return statusFlow[currentIndex + 1]
    }
    return null
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-amber-100 text-amber-800 border-amber-200'
      case 'ACCEPTED':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'PREPARING':
        return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'READY':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'SERVED':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING':
      case 'ACCEPTED':
        return <Clock className="h-4 w-4" />
      case 'PREPARING':
        return <ChefHat className="h-4 w-4" />
      case 'READY':
        return <CheckCircle className="h-4 w-4" />
      case 'SERVED':
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const pendingOrders = orders.filter(o => ['PENDING', 'ACCEPTED'].includes(o.status))
  const preparingOrders = orders.filter(o => o.status === 'PREPARING')
  const readyOrders = orders.filter(o => o.status === 'READY')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ChefHat className="h-6 w-6" />
            Kitchen Display System
          </h1>
          <p className="text-muted-foreground">Real-time order management for kitchen staff</p>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="gap-2"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {soundEnabled ? 'Sound On' : 'Sound Off'}
          </Button>
          <Button variant="outline" size="sm" onClick={fetchOrders} disabled={loading} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700">New Orders</p>
                <p className="text-2xl font-bold text-amber-800">{pendingOrders.length}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-amber-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-700">Preparing</p>
                <p className="text-2xl font-bold text-orange-800">{preparingOrders.length}</p>
              </div>
              <ChefHat className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-700">Ready to Serve</p>
                <p className="text-2xl font-bold text-green-800">{readyOrders.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order Columns */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Pending Orders */}
        <div className="lg:col-span-1">
          <Card className="border-amber-200">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-amber-800">
                <AlertCircle className="h-5 w-5" />
                New Orders ({pendingOrders.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {pendingOrders.length === 0 ? (
                <div className="p-8 text-center text-amber-600">
                  <AlertCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>No new orders</p>
                </div>
              ) : (
                <div className="divide-y divide-amber-100">
                  {pendingOrders.map((order) => (
                    <KDSOrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={updateStatus}
                      nextStatus={getNextStatus(order.status)}
                      getStatusColor={getStatusColor}
                      getStatusIcon={getStatusIcon}
                      highlighted={true}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Preparing Orders */}
        <div className="lg:col-span-1">
          <Card className="border-orange-200">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-orange-800">
                <ChefHat className="h-5 w-5" />
                Preparing ({preparingOrders.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {preparingOrders.length === 0 ? (
                <div className="p-8 text-center text-orange-600">
                  <ChefHat className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Nothing cooking</p>
                </div>
              ) : (
                <div className="divide-y divide-orange-100">
                  {preparingOrders.map((order) => (
                    <KDSOrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={updateStatus}
                      nextStatus={getNextStatus(order.status)}
                      getStatusColor={getStatusColor}
                      getStatusIcon={getStatusIcon}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Ready Orders */}
        <div className="lg:col-span-1">
          <Card className="border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-green-800">
                <CheckCircle className="h-5 w-5" />
                Ready to Serve ({readyOrders.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {readyOrders.length === 0 ? (
                <div className="p-8 text-center text-green-600">
                  <CheckCircle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Nothing ready</p>
                </div>
              ) : (
                <div className="divide-y divide-green-100">
                  {readyOrders.map((order) => (
                    <KDSOrderCard
                      key={order.id}
                      order={order}
                      onStatusChange={updateStatus}
                      nextStatus={getNextStatus(order.status)}
                      getStatusColor={getStatusColor}
                      getStatusIcon={getStatusIcon}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Completed/Recent Orders (Collapsible) */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ChefHat className="h-5 w-5" />
              Recent Completed
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {orders
              .filter(o => ['SERVED', 'COMPLETED'].includes(o.status))
              .slice(0, 8)
              .map((order) => (
                <div key={order.id} className="p-3 bg-muted/30 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">#{order.orderNumber}</span>
                    <Badge variant="outline" className="text-xs">
                      Table {order.table.number}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {order.items.map(i => i.product.name).join(', ')}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(order.createdAt), 'HH:mm')}
                  </p>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function KDSOrderCard({
  order,
  onStatusChange,
  nextStatus,
  getStatusColor,
  getStatusIcon,
  highlighted = false,
}: {
  order: Order
  onStatusChange: (id: string, status: string) => void
  nextStatus: string | null
  getStatusColor: (status: string) => string
  getStatusIcon: (status: string) => React.ReactNode
  highlighted?: boolean
}) {
  const statusColor = getStatusColor(order.status)
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className={`p-4 transition-all ${highlighted ? 'bg-amber-50 animate-pulse' : ''}`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-lg">#{order.orderNumber}</span>
            <Badge className={statusColor} variant="outline">
              <span className="flex items-center gap-1">
                {getStatusIcon(order.status)}
                {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
              </span>
            </Badge>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="font-medium">Table {order.table.number}</span>
            {order.customerName && <span>• {order.customerName}</span>}
            <span>• {format(new Date(order.createdAt), 'HH:mm')}</span>
          </div>
        </div>
        {nextStatus && (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              onStatusChange(order.id, nextStatus)
            }}
            className="whitespace-nowrap flex-1 sm:flex-none"
          >
            Mark {nextStatus.charAt(0) + nextStatus.slice(1).toLowerCase()}
          </Button>
        )}
      </div>

      {expanded && (
        <div className="mt-3 space-y-2 border-t pt-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-3 text-sm">
              <span className="text-muted-foreground">x{item.quantity}</span>
              <span className="font-medium">{item.product.name}</span>
              <span className="text-xs">{item.product.isVeg ? '🥗' : '🍗'}</span>
              {(item.customizations?.length || item.addOns?.length) && (
                <span className="text-muted-foreground ml-auto text-xs">
                  {item.customizations?.map(c => c.name).join(', ')}
                  {item.addOns?.map(a => `${a.name} x${a.quantity}`).join(', ')}
                </span>
              )}
            </div>
          ))}

          {order.specialNotes && (
            <div className="p-2 bg-amber-50 border border-amber-200 rounded text-sm text-amber-800">
              <strong>Special: </strong> {order.specialNotes}
            </div>
          )}

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>Ordered at {format(new Date(order.createdAt), 'HH:mm:ss')}</span>
          </div>
        </div>
      )}

      {!expanded && (
        <div className="text-xs text-muted-foreground flex items-center gap-1">
          {order.items.length} item{order.items.length !== 1 ? 's' : ''} • Click to expand
        </div>
      )}
    </div>
  )
}