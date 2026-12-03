'use client'

import Link from 'next/link'
import { Menu, X, Search, ShoppingCart, MapPin, Clock, User } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils-classes'
import Image from 'next/image'

interface RestaurantData {
  name: string
  slug: string
  logo: string | null
  cover: string | null
  location: string | null
  hours: string | null
  status: string
  prepTime: string
}

export function RestaurantHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [restaurant, setRestaurant] = useState<RestaurantData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRestaurant()
  }, [])

  const fetchRestaurant = async () => {
    try {
      const tableToken = new URLSearchParams(window.location.search).get('tableToken')
      const restaurantSlug = 'urban-plate'
      const url = tableToken
        ? `/api/menu?tableToken=${tableToken}&restaurantSlug=${restaurantSlug}`
        : `/api/menu?restaurantSlug=${restaurantSlug}`
      const response = await fetch(url)
      if (!response.ok) throw new Error('Failed to fetch restaurant')
      const data = await response.json()
      setRestaurant({
        name: data.restaurant.name,
        slug: data.restaurant.slug,
        logo: data.restaurant.logo,
        cover: data.restaurant.cover,
        location: data.restaurant.address,
        hours: `Open: ${data.restaurant.settings?.find((s: any) => s.key === 'opening_time')?.value || '11:00'} - ${data.restaurant.settings?.find((s: any) => s.key === 'closing_time')?.value || '22:00'}`,
        status: data.restaurant.open ? 'OPEN' : 'CLOSED',
        prepTime: `${data.restaurant.prepTimeMinutes || 25}-${(data.restaurant.prepTimeMinutes || 25) + 10} min`,
      })
    } catch (err) {
      console.error('Restaurant fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="relative bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="w-full h-64 bg-gradient-to-r from-primary/10 to-primary/20 animate-pulse" />
        </div>
        <div className="relative px-4 pt-4 pb-6">
          <div className="flex items-center justify-between">
            <div className="h-12 w-12 rounded-full bg-muted animate-pulse" />
            <div className="flex-1 text-center md:text-left ml-4">
              <div className="h-6 w-48 bg-muted animate-pulse rounded mx-auto md:mx-0 mb-2" />
              <div className="h-4 w-64 bg-muted animate-pulse rounded mx-auto md:mx-0" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  const displayData = restaurant || {
    name: 'THE URBAN PLATE',
    slug: 'urban-plate',
    logo: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200',
    cover: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200',
    location: '123 Restaurant Street, Food District, City',
    hours: 'Open: 11:00 AM - 10:00 PM',
    status: 'OPEN',
    prepTime: '25-35 min',
  }

  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-white">
      <div className="absolute inset-0 overflow-hidden">
        {displayData.cover ? (
          <Image
            src={displayData.cover}
            alt="Cover"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
        ) : (
          <div className="w-full h-64 bg-gradient-to-r from-primary/10 to-primary/20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="relative">
        <header className="flex items-center justify-between px-4 pt-4 pb-6">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/search">
                <Search className="h-4 w-4 mr-2" />
                Search
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
              </Link>
            </Button>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              {displayData.logo ? (
                <Image
                  src={displayData.logo}
                  alt={displayData.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover border-2 border-primary shadow-lg"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center border-2 border-primary shadow-lg">
                  <span className="text-2xl">🍽️</span>
                </div>
              )}
              <div>
                <h1 className="text-2xl font-bold text-foreground">{displayData.name}</h1>
                <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                  {displayData.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {displayData.location}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6 text-sm">
              {displayData.hours && (
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {displayData.hours}
                </span>
              )}
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {displayData.prepTime}
              </span>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                {displayData.status}
              </span>
            </div>
          </div>

          <div className="hidden md:block">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </header>

        <nav className={cn('md:hidden absolute top-16 left-0 right-0 bg-background shadow-lg p-4 rounded-b-xl border-t', mobileOpen ? 'block' : 'hidden')}>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/search">Search</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/cart">
                <ShoppingCart className="h-4 w-4" /> Cart
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </section>
  )
}