'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ChefHat,
  Clock,
  CheckCircle,
  AlertCircle,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  RotateCw,
  CheckCircle2,
  Trash2,
  AlertTriangle,
} from 'lucide-react'
import { format, differenceInMinutes } from 'date-fns'
import { useSound } from '@/hooks/use-sound'
import { useKitchenAuth } from '@/hooks/use-kitchen-auth'

interface OrderItem {
  id: string
  quantity: number
  price: number
  product: { name: string; isVeg: boolean; image: string | null }
  customizations: Array<{ name: string; price: number; type: 'variant' | 'addOn' }>
  addOns: Array<{ name: string; price: number; quantity: number }>
}

interface Order {
  id: string
  orderNumber: number
  status: string
  total: number
  createdAt: string
  updatedAt: string
  readyAt: string | null
  servedAt: string | null
  customerName: string | null
  table: { id: string; name: string; number: string }
  items: OrderItem[]
  specialNotes: string | null
}

const statusDisplayNames: Record<string, string> = {
  PENDING: 'New',
  ACCEPTED: 'Accepted',
  PREPARING: 'Preparing',
  READY: 'Ready',
  SERVED: 'Served',
  COMPLETED: 'Completed',
}

const statusActions: Record<string, string> = {
  PENDING: 'ACCEPT ORDER',
  ACCEPTED: 'ACKNOWLEDGE',
  PREPARING: 'START PREPARATION',
  READY: 'MARK READY',
  SERVED: 'MARK SERVED',
}

const sectionTitles: Record<string, { icon: React.ComponentType<{ className?: string }>; label: string }> = {
  PENDING: { icon: AlertCircle, label: 'NEW ORDERS' },
  ACCEPTED: { icon: CheckCircle2, label: 'ACCEPTED' },
  PREPARING: { icon: ChefHat, label: 'PREPARING' },
  READY: { icon: CheckCircle, label: 'READY TO SERVE' },
  SERVED: { icon: CheckCircle2, label: 'SERVED' },
  COMPLETED: { icon: ChefHat, label: 'COMPLETED / CANCELLED' },
}

export default function KitchenDisplayPage() {
  const router = useRouter()
  const { logout, authenticated } = useKitchenAuth()
  const { play } = useSound()

  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting')
  const [lastFetchError, setLastFetchError] = useState<string | null>(null)
  const [offlineQueue, setOfflineQueue] = useState<Array<{ orderId: string; newStatus: string }>>([])
  const isMountedRef = useRef(true)
  const fetchIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const ordersRef = useRef<Order[]>([])
  const offlineQueueRef = useRef<Array<{ orderId: string; newStatus: string }>>([])

  useEffect(() => {
    offlineQueueRef.current = offlineQueue
  }, [offlineQueue])

  // Check auth on mount
  useEffect(() => {
    if (!authenticated) {
      router.push('/kitchen-login')
    }
  }, [authenticated, router])

  // Tick to keep elapsed-time displays fresh between fetches
  const [, setNowTick] = useState(0)
  useEffect(() => {
    const tick = setInterval(() => setNowTick(n => n + 1), 10000)
    return () => clearInterval(tick)
  }, [])

  const fetchOrders = useCallback(async () => {
    if (!isMountedRef.current) return

    try {
      const response = await fetch('/api/admin/kds', {
        headers: { 'Cache-Control': 'no-cache' },
      })

      if (!response.ok) {
        if (response.status === 401) {
          setConnectionStatus('disconnected')
          router.push('/kitchen-login')
          return
        }
        throw new Error(`HTTP ${response.status}`)
      }

      const data = await response.json()
      const newOrders: Order[] = data.orders || []

      // Detect truly new orders by comparing IDs against the previous fetch
      if (ordersRef.current.length > 0) {
        const prevIds = new Set(ordersRef.current.map(o => o.id))
        const brandNew = newOrders.filter(o => !prevIds.has(o.id) && o.status === 'PENDING')
        if (brandNew.length > 0 && soundEnabled) {
          play('new-order')
        }
      }

      // Update ref and state
      ordersRef.current = newOrders
      setOrders(newOrders)
      setConnectionStatus('connected')
      setLastFetchError(null)

      // Process offline queue if connected
      if (offlineQueueRef.current.length > 0) {
        processOfflineQueue()
      }
    } catch (error) {
      console.error('KDS fetch error:', error)
      setConnectionStatus('disconnected')
      setLastFetchError(error instanceof Error ? error.message : 'Connection lost')

      // Schedule retry
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current)
      retryTimeoutRef.current = setTimeout(() => {
        if (isMountedRef.current) {
          fetchOrders()
        }
      }, 5000)
    } finally {
      if (isMountedRef.current) {
        setLoading(false)
      }
    }
  }, [soundEnabled, router, play])

  const processOfflineQueue = useCallback(async () => {
    for (const item of offlineQueueRef.current) {
      try {
        const response = await fetch(`/api/orders/${item.orderId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: item.newStatus }),
        })
        if (!response.ok) {
          // 4xx means this retry can never succeed (invalid transition,
          // order moved elsewhere) - drop it instead of retrying forever
          if (response.status >= 400 && response.status < 500) {
            setOfflineQueue(prev => prev.filter(q => !(q.orderId === item.orderId && q.newStatus === item.newStatus)))
            continue
          }
          break
        }
        setOfflineQueue(prev => prev.filter(q => !(q.orderId === item.orderId && q.newStatus === item.newStatus)))
      } catch {
        break
      }
    }
  }, [])

  const updateOrderStatus = async (orderId: string, newStatus: string): Promise<void> => {
    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!response.ok) {
        throw new Error(`Failed to update status: ${response.status}`)
      }

      // Optimistic update - refetch will happen via interval
      fetchOrders()
    } catch (error) {
      // Add to offline queue for later retry
      setOfflineQueue(prev => [...prev, { orderId, newStatus }])
      setConnectionStatus('disconnected')
      throw error
    }
  }

  // Initial fetch and polling - runs once for the page lifetime
  useEffect(() => {
    isMountedRef.current = true
    fetchOrders()
    fetchIntervalRef.current = setInterval(() => {
      if (isMountedRef.current) fetchOrders()
    }, 3000)
    return () => {
      isMountedRef.current = false
      if (fetchIntervalRef.current) clearInterval(fetchIntervalRef.current)
      if (retryTimeoutRef.current) clearTimeout(retryTimeoutRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'PENDING': return 'bg-amber-900/30 text-amber-300 border-amber-600/50'
      case 'ACCEPTED': return 'bg-blue-900/30 text-blue-300 border-blue-600/50'
      case 'PREPARING': return 'bg-orange-900/30 text-orange-300 border-orange-600/50'
      case 'READY': return 'bg-green-900/30 text-green-300 border-green-600/50'
      case 'SERVED': return 'bg-purple-900/30 text-purple-300 border-purple-600/50'
      case 'COMPLETED': return 'bg-slate-900/30 text-slate-300 border-slate-600/50'
      default: return 'bg-gray-900/30 text-gray-300 border-gray-600/50'
    }
  }

  const getSectionColor = (status: string): string => {
    switch (status) {
      case 'PENDING': return 'border-amber-600/50 bg-amber-900/10'
      case 'ACCEPTED': return 'border-blue-600/50 bg-blue-900/10'
      case 'PREPARING': return 'border-orange-600/50 bg-orange-900/10'
      case 'READY': return 'border-green-600/50 bg-green-900/10'
      case 'SERVED': return 'border-purple-600/50 bg-purple-900/10'
      default: return 'border-slate-600/50 bg-slate-900/10'
    }
  }

  const pendingOrders = orders.filter(o => ['PENDING', 'ACCEPTED'].includes(o.status))
  const preparingOrders = orders.filter(o => o.status === 'PREPARING')
  const readyOrders = orders.filter(o => o.status === 'READY')
  const servedOrders = orders.filter(o => o.status === 'SERVED')
  const completedOrders = orders.filter(o => ['COMPLETED', 'CANCELLED'].includes(o.status))

  const formatTimeAgo = (dateString: string) => {
    const diff = differenceInMinutes(new Date(), new Date(dateString))
    if (diff < 1) return 'Just now'
    if (diff < 60) return `${diff}m ago`
    return format(new Date(dateString), 'HH:mm')
  }

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="min-h-screen bg-luxury-midnight flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-luxury-midnight/95 backdrop-blur-sm border-b border-luxury-charcoal px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-luxury-gold to-luxury-gold-metallic flex items-center justify-center shadow-gold">
              <ChefHat className="h-6 w-6 text-luxury-midnight" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-luxury-ivory">Kitchen Display</h1>
              <p className="font-sans text-xs text-luxury-muted">THE URBAN PLATE</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${connectionStatus === 'connected' ? 'bg-green-900/30 text-green-300 border border-green-600/50' : 'bg-red-900/30 text-red-300 border border-red-600/50'}`}>
              {connectionStatus === 'connected' ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
              <span className="font-sans text-xs font-medium capitalize">{connectionStatus}</span>
            </div>

            {/* Sound Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="gap-2 text-luxury-gold hover:text-luxury-gold"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span className="hidden sm:inline font-sans text-xs">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
            </Button>

            {/* Refresh */}
            <Button
              variant="ghost"
              size="sm"
              onClick={fetchOrders}
              disabled={loading}
              className="gap-2 text-luxury-gold hover:text-luxury-gold"
            >
              <RotateCw className="h-4 w-4" />
              <span className="hidden sm:inline font-sans text-xs">Refresh</span>
            </Button>

            {/* Logout */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-2 text-luxury-muted hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline font-sans text-xs">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16 pb-4 px-4 overflow-y-auto">
        <div className="container mx-auto max-w-6xl">
          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <StatCard
              label="New"
              count={pendingOrders.length}
              icon={AlertCircle}
              color="luxury-orange"
              bgColor="bg-amber-900/20"
              borderColor="border-amber-600/30"
            />
            <StatCard
              label="Preparing"
              count={preparingOrders.length}
              icon={ChefHat}
              color="luxury-orange"
              bgColor="bg-orange-900/20"
              borderColor="border-orange-600/30"
            />
            <StatCard
              label="Ready"
              count={readyOrders.length}
              icon={CheckCircle}
              color="luxury-gold"
              bgColor="bg-green-900/20"
              borderColor="border-green-600/30"
            />
          </div>

          {/* Error Banner */}
          {lastFetchError && (
            <div className="mb-4 p-3 bg-red-900/30 border border-red-600/50 rounded-lg flex items-center justify-between text-red-300">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                <span className="font-sans text-sm">Connection issue: {lastFetchError}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={fetchOrders} className="text-red-300 hover:text-red-100">
                <RotateCw className="h-4 w-4 mr-1" />
                Retry
              </Button>
            </div>
          )}

          {/* Vertical Workflow Sections */}
          <div className="space-y-4">
            {/* Section 1: NEW ORDERS */}
            <KitchenSection
              status="PENDING"
              orders={pendingOrders.filter(o => o.status === 'PENDING')}
              nextStatus="ACCEPTED"
              onStatusChange={updateOrderStatus}
              getStatusColor={getStatusColor}
              getSectionColor={getSectionColor}
              formatTimeAgo={formatTimeAgo}
              soundEnabled={soundEnabled}
              playSound={play}
              highlighted={true}
            />

            {/* Section 2: ACCEPTED */}
            <KitchenSection
              status="ACCEPTED"
              orders={pendingOrders.filter(o => o.status === 'ACCEPTED')}
              nextStatus="PREPARING"
              onStatusChange={updateOrderStatus}
              getStatusColor={getStatusColor}
              getSectionColor={getSectionColor}
              formatTimeAgo={formatTimeAgo}
              soundEnabled={soundEnabled}
              playSound={play}
            />

            {/* Section 3: PREPARING */}
            <KitchenSection
              status="PREPARING"
              orders={preparingOrders}
              nextStatus="READY"
              onStatusChange={updateOrderStatus}
              getStatusColor={getStatusColor}
              getSectionColor={getSectionColor}
              formatTimeAgo={formatTimeAgo}
              soundEnabled={soundEnabled}
              playSound={play}
            />

            {/* Section 4: READY TO SERVE */}
            <KitchenSection
              status="READY"
              orders={readyOrders}
              nextStatus="SERVED"
              onStatusChange={updateOrderStatus}
              getStatusColor={getStatusColor}
              getSectionColor={getSectionColor}
              formatTimeAgo={formatTimeAgo}
              soundEnabled={soundEnabled}
              playSound={play}
            />

            {/* Section 5: SERVED */}
            <KitchenSection
              status="SERVED"
              orders={servedOrders}
              nextStatus="COMPLETED"
              onStatusChange={updateOrderStatus}
              getStatusColor={getStatusColor}
              getSectionColor={getSectionColor}
              formatTimeAgo={formatTimeAgo}
              soundEnabled={soundEnabled}
              playSound={play}
            />

            {/* Section 6: COMPLETED / HISTORY */}
            {completedOrders.length > 0 && (
              <Card className={`${getSectionColor('COMPLETED')} border-l-4 border-luxury-gold/30`}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-luxury-gold text-lg">
                    <ChefHat className="h-5 w-5" />
                    Completed / Cancelled ({completedOrders.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 max-h-64 overflow-y-auto">
                  <div className="divide-y divide-slate-800/50">
                    {completedOrders.slice(0, 10).map((order) => (
                      <CompactOrderCard
                        key={order.id}
                        order={order}
                        getStatusColor={getStatusColor}
                        formatTimeAgo={formatTimeAgo}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      {/* Bottom spacer for fixed header */}
      <div className="h-16" />
    </div>
  )
}

// ===== Sub-components =====

interface StatCardProps {
  label: string
  count: number
  icon: React.ComponentType<{ className?: string }>
  color: 'luxury-gold' | 'luxury-orange'
  bgColor: string
  borderColor: string
}

function StatCard({ label, count, icon: Icon, color, bgColor, borderColor }: StatCardProps) {
  const colorClasses = {
    'luxury-gold': 'text-luxury-gold bg-luxury-gold/10',
    'luxury-orange': 'text-luxury-orange bg-luxury-orange/10',
  }

  return (
    <Card className={`${bgColor} ${borderColor} shadow-elegant`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-sans text-xs text-luxury-muted uppercase tracking-wider">{label}</p>
            <p className="font-display text-3xl font-bold text-luxury-ivory">{count}</p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface KitchenSectionProps {
  status: string
  orders: Order[]
  nextStatus: string
  onStatusChange: (orderId: string, newStatus: string) => Promise<void>
  getStatusColor: (status: string) => string
  getSectionColor: (status: string) => string
  formatTimeAgo: (dateString: string) => string
  soundEnabled: boolean
  playSound: (sound: string) => void
  highlighted?: boolean
}

function KitchenSection({
  status,
  orders,
  nextStatus,
  onStatusChange,
  getStatusColor,
  getSectionColor,
  formatTimeAgo,
  soundEnabled,
  playSound,
  highlighted = false,
}: KitchenSectionProps) {
  const { icon: SectionIcon, label } = sectionTitles[status] || { icon: AlertCircle, label: status }
  const sectionColor = getSectionColor(status)
  const actionText = statusActions[status] || 'NEXT'

  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set())

  const handleStatusChange = async (orderId: string) => {
    try {
      await onStatusChange(orderId, nextStatus)
      if (soundEnabled) {
        playSound('new-order')
      }
    } catch (error) {
      console.error('Status change failed:', error)
    }
  }

  return (
    <Card className={`${sectionColor} border-l-4 border-luxury-gold/30 ${highlighted ? 'animate-pulse ring-2 ring-luxury-orange/30' : ''}`}>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-3 text-lg">
          <SectionIcon className="h-5 w-5" />
          <span className="font-display font-bold text-luxury-ivory">{label}</span>
          <Badge variant="outline" className={getStatusColor(status)}>
            {orders.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {orders.length === 0 ? (
          <div className="p-8 text-center text-luxury-muted/50">
            <SectionIcon className="h-12 w-12 mx-auto mb-2 opacity-30" />
            <p className="font-sans text-sm">No {label.toLowerCase()}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/50">
            {orders.map((order) => (
              <KitchenOrderCard
                key={order.id}
                order={order}
                nextStatus={nextStatus}
                actionText={actionText}
                onStatusChange={handleStatusChange}
                getStatusColor={getStatusColor}
                formatTimeAgo={formatTimeAgo}
                isExpanded={expandedOrders.has(order.id)}
                onToggleExpand={() => setExpandedOrders(prev => {
                  const next = new Set(prev)
                  if (next.has(order.id)) next.delete(order.id)
                  else next.add(order.id)
                  return next
                })}
                highlighted={highlighted && order.status === 'PENDING'}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

interface KitchenOrderCardProps {
  order: Order
  nextStatus: string
  actionText: string
  onStatusChange: (orderId: string) => void
  getStatusColor: (status: string) => string
  formatTimeAgo: (dateString: string) => string
  isExpanded: boolean
  onToggleExpand: () => void
  highlighted?: boolean
}

function KitchenOrderCard({
  order,
  nextStatus,
  actionText,
  onStatusChange,
  getStatusColor,
  formatTimeAgo,
  isExpanded,
  onToggleExpand,
  highlighted = false,
}: KitchenOrderCardProps) {
  const statusColor = getStatusColor(order.status)
  const prepTime = order.readyAt
    ? differenceInMinutes(new Date(order.readyAt), new Date(order.createdAt))
    : differenceInMinutes(new Date(), new Date(order.createdAt))

  return (
    <div
      className={`p-4 transition-all cursor-pointer ${highlighted ? 'bg-amber-900/20' : ''}`}
      onClick={onToggleExpand}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-display text-xl font-bold text-luxury-ivory">#{order.orderNumber}</span>
            <Badge variant="outline" className={statusColor}>
              <span className="flex items-center gap-1 font-sans text-xs">
                {statusDisplayNames[order.status] || order.status}
              </span>
            </Badge>
            {highlighted && order.status === 'PENDING' && (
              <span className="flex items-center gap-1 text-xs text-amber-300 animate-pulse">
                <AlertCircle className="h-3 w-3" />
                NEW
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-sm text-luxury-muted flex-wrap">
            <span className="font-medium text-luxury-ivory">Table {order.table.number}</span>
            {order.customerName && <span className="font-sans">• {order.customerName}</span>}
            <span className="font-sans">• {formatTimeAgo(order.createdAt)}</span>
            <span className="font-sans">• {prepTime}m</span>
          </div>
        </div>
        {nextStatus && (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              onStatusChange(order.id)
            }}
            className="whitespace-nowrap flex-1 sm:flex-none btn-luxury-primary text-sm py-2"
          >
            {actionText}
          </Button>
        )}
      </div>

      {isExpanded && (
        <div className="mt-3 space-y-2 border-t border-slate-800/50 pt-3 animate-fade-in">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-3 text-sm">
              <span className="text-luxury-muted font-medium">x{item.quantity}</span>
              <span className="font-sans text-luxury-ivory flex-1 min-w-0 truncate">{item.product.name}</span>
              <span className="text-luxury-muted text-xs">{item.product.isVeg ? '🥗' : '🍗'}</span>
              {(item.customizations?.length || item.addOns?.length) && (
                <span className="text-luxury-muted/70 text-xs ml-auto max-w-xs truncate">
                  {item.customizations?.map(c => `${c.name}${c.price > 0 ? ` +₹${c.price}` : ''}`).join(', ')}
                  {item.addOns?.map(a => `${a.name} x${a.quantity}${a.price > 0 ? ` +₹${a.price * a.quantity}` : ''}`).join(', ')}
                </span>
              )}
            </div>
          ))}

          {order.specialNotes && (
            <div className="p-3 bg-amber-900/30 border border-amber-600/50 rounded text-sm text-amber-200">
              <strong className="text-amber-300">Special: </strong> {order.specialNotes}
            </div>
          )}

          <div className="flex items-center gap-2 text-xs text-luxury-muted/70">
            <Clock className="h-3 w-3" />
            <span>Ordered at {format(new Date(order.createdAt), 'HH:mm:ss')}</span>
            {order.readyAt && (
              <>
                <span>•</span>
                <span>Ready at {format(new Date(order.readyAt), 'HH:mm:ss')}</span>
              </>
            )}
          </div>
        </div>
      )}

      {!isExpanded && (
        <div className="text-xs text-luxury-muted/60 flex items-center gap-1">
          {order.items.length} item{order.items.length !== 1 ? 's' : ''} • Tap to expand
        </div>
      )}
    </div>
  )
}

interface CompactOrderCardProps {
  order: Order
  getStatusColor: (status: string) => string
  formatTimeAgo: (dateString: string) => string
}

function CompactOrderCard({ order, getStatusColor, formatTimeAgo }: CompactOrderCardProps) {
  const statusColor = getStatusColor(order.status)

  return (
    <div className="p-3 bg-slate-900/30 rounded-none border-none">
      <div className="flex items-center justify-between mb-2">
        <span className="font-display text-base font-bold text-luxury-ivory">#{order.orderNumber}</span>
        <Badge variant="outline" className={statusColor}>
          <span className="flex items-center gap-1 font-sans text-xs">
            {statusDisplayNames[order.status] || order.status}
          </span>
        </Badge>
      </div>
      <p className="text-xs text-luxury-muted/80 mb-1">
        {order.items.map(i => i.product.name).join(', ')}
      </p>
      <div className="flex items-center justify-between text-xs text-luxury-muted/60">
        <span>Table {order.table.number}</span>
        <span>{formatTimeAgo(order.createdAt)}</span>
      </div>
    </div>
  )
}