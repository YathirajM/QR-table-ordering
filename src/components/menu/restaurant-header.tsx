'use client'

import Link from 'next/link'
import { Menu, X, Search, ShoppingCart, MapPin, Clock, User } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils-classes'

const restaurantData = {
  name: 'THE URBAN PLATE',
  slug: 'urban-plate',
  logo: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200',
  cover: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200',
  location: '123 Restaurant Street, Food District, City',
  hours: 'Open: 11:00 AM - 10:00 PM',
  status: 'OPEN',
  prepTime: '25-35 min',
}

export function RestaurantHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-white">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={restaurantData.cover}
          alt="Cover"
          className="w-full h-64 object-cover opacity-30"
        />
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
              <img
                src={restaurantData.logo}
                alt={restaurantData.name}
                className="h-12 w-12 rounded-full object-cover border-2 border-primary shadow-lg"
              />
              <div>
                <h1 className="text-2xl font-bold text-foreground">{restaurantData.name}</h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {restaurantData.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-6 text-sm">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {restaurantData.hours}
              </span>
              <span className="flex items-center gap-1">
                <User className="h-4 w-4" />
                {restaurantData.prepTime}
              </span>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                {restaurantData.status}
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