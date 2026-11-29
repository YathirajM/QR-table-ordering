'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { RestaurantHeader } from '@/components/menu/restaurant-header'
import { FoodDiscovery } from '@/components/menu/food-discovery'
import { MobileMenu } from '@/components/menu/mobile-menu'
import { CartModal } from '@/components/cart/cart-modal'
import { CartProvider } from '@/components/cart/cart-context'

interface TableData {
  id: string
  name: string
  number: string
  capacity: number
  isActive: boolean
}

export default function QRMenuPage({ params }: { params: { token: string } }) {
  const [isValid, setIsValid] = useState(false)
  const [loading, setLoading] = useState(true)
  const [tableData, setTableData] = useState<TableData | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    verifyToken(params.token)
  }, [params.token])

  async function verifyToken(token: string) {
    try {
      const response = await fetch(`/api/qr/verify?token=${token}`)
      if (response.ok) {
        const data = await response.json()
        setTableData(data.table)
        setIsValid(true)
      }
    } catch (error) {
      console.error('Token verification failed:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary border-t-transparent mx-auto mb-4"></div>
          <p>Loading menu...</p>
        </div>
      </div>
    )
  }

  if (!isValid) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <CardContent>
            <h2 className="text-2xl font-bold mb-4">Invalid QR Code</h2>
            <p className="text-muted-foreground mb-6">This QR code is not valid or has expired.</p>
            <Button onClick={() => router.push('/')}>Go to Home</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <MobileMenu />

        <RestaurantHeader />
        <FoodDiscovery />

        <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </CartProvider>
  )
}