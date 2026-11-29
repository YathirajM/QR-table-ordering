'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Search, ShoppingCart, MapPin, Clock, User, Home, Star, Utensils, Beer, Cake, Leaf, Soup, Coffee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils-classes'

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/categories', label: 'Categories', icon: Utensils },
  { href: '/best-sellers', label: 'Bestsellers', icon: Star },
  { href: '/beverages', label: 'Beverages', icon: Coffee },
  { href: '/desserts', label: 'Desserts', icon: Cake },
  { href: '/cart', label: 'Cart', icon: ShoppingCart, hasBadge: true },
]

const categories = [
  { id: 'starters', name: 'Starters', emoji: '🥟' },
  { id: 'indian', name: 'Indian', emoji: '🍛' },
  { id: 'main', name: 'Main Course', emoji: '🍚' },
  { id: 'chinese', name: 'Chinese', emoji: '🥢' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'burgers', name: 'Burgers', emoji: '🍔' },
  { id: 'beverages', name: 'Beverages', emoji: '☕' },
  { id: 'desserts', name: 'Desserts', emoji: '🍰' },
]

export function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b md:hidden">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <div className="text-center">
            <span className="text-lg font-bold">The Urban Plate</span>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/cart">
              <Button variant="ghost" size="sm">
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {open && (
        <nav className="fixed inset-0 z-40 bg-background/95 overflow-y-auto pt-16">
          <div className="container mx-auto px-4 py-6">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </div>
                  {item.hasBadge && (
                    <Badge variant="secondary" size="sm">
                      0
                    </Badge>
                  )}
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                Categories
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/${category.id}`}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <span className="text-lg">{category.emoji}</span>
                    <span className="text-sm">{category.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <Link
                href="/table-info"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
                onClick={() => setOpen(false)}
              >
                <MapPin className="h-5 w-5" />
                <span>My Table</span>
              </Link>
            </div>
          </div>
        </nav>
      )}
    </>
  )
}