'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard,
  ChefHat,
  Utensils,
  ArrowRight,
  Sparkles,
  Lock,
  MousePointer,
  Smartphone,
  Tablet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const destinations = [
  {
    id: 'admin',
    title: "OWNER'S COMMAND CENTER",
    description: 'Take complete control of your restaurant. Manage orders, menus, customers, payments, staff, tables, promotions and business performance.',
    icon: LayoutDashboard,
    iconBg: 'from-luxury-gold to-luxury-gold-metallic',
    borderColor: 'border-luxury-gold/50',
    hoverColor: 'hover:border-luxury-gold hover:shadow-gold',
    route: '/admin/login',
    buttonText: 'ENTER ADMIN DASHBOARD',
    features: ['Real-time analytics', 'Menu management', 'Staff & tables', 'Payment reconciliation'],
    requiresAuth: true,
  },
  {
    id: 'kitchen',
    title: 'KITCHEN COMMAND CENTER',
    description: 'Manage incoming orders, acknowledge requests, monitor preparation and deliver every order on time.',
    icon: ChefHat,
    iconBg: 'from-luxury-orange to-luxury-orange-muted',
    borderColor: 'border-luxury-orange/50',
    hoverColor: 'hover:border-luxury-orange hover:shadow-orange',
    route: '/kitchen-login',
    buttonText: 'OPEN KITCHEN DISPLAY',
    features: ['Vertical workflow', 'Sound alerts', 'Offline sync', 'Tablet optimized'],
    requiresAuth: true,
  },
  {
    id: 'customer',
    title: 'THE DINING EXPERIENCE',
    description: 'Explore our menu, discover signature dishes, customize your favourites and enjoy effortless QR-based ordering.',
    icon: Utensils,
    iconBg: 'from-luxury-gold/80 to-luxury-gold-metallic/80',
    borderColor: 'border-luxury-gold/30',
    hoverColor: 'hover:border-luxury-gold/50 hover:shadow-gold',
    route: '/demo-select',
    buttonText: 'EXPLORE MENU',
    features: ['QR table ordering', 'Customization', 'Live tracking', 'Digital receipts'],
    requiresAuth: false,
    demo: true,
  },
]

export default function PortalPage() {
  const [mounted, setMounted] = useState(false)
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Staggered entrance animation
    const timer = setTimeout(() => {
      setShowContent(true)
      // Stagger card reveals
      destinations.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => new Set([...prev, index]))
        }, index * 200)
      })
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-luxury-midnight flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-gold-metallic flex items-center justify-center animate-pulse-gold">
            <Sparkles className="h-8 w-8 text-luxury-midnight" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-luxury-midnight relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-midnight-gradient" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-luxury-gold/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-luxury-orange/10 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-luxury-gold/5 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF62' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-midnight/80 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-midnight/60 via-transparent to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Navigation / Logo Bar */}
        <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-luxury-gold to-luxury-gold-metallic flex items-center justify-center shadow-gold">
                <Sparkles className="h-7 w-7 text-luxury-midnight" />
              </div>
              <span className="font-display text-2xl font-bold text-luxury-ivory tracking-tight">THE URBAN PLATE</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden sm:block font-sans text-sm text-luxury-muted">Restaurant Operating System</span>
            </div>
          </div>
        </header>

        {/* Main Hero Section */}
        <main className="flex-1 flex items-center justify-center pt-20 pb-20 px-4">
          <div className="container mx-auto max-w-6xl w-full">
            {/* Hero Typography */}
            <div
              className="text-center mb-16"
              style={{
                opacity: showContent ? 1 : 0,
                transform: showContent ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
              }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-luxury-charcoal border border-luxury-gold/30 mb-6 animate-fade-in">
                <span className="font-sans text-xs text-luxury-gold tracking-widest uppercase">Restaurant Operating System</span>
                <div className="w-px h-4 bg-gradient-to-b from-transparent via-luxury-gold to-transparent animate-pulse" />
                <span className="font-sans text-xs text-luxury-muted tracking-widest uppercase">v2.0</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-luxury-ivory leading-tight tracking-tight mb-6 animate-slide-up">
                THE ART OF DINING.
                <br />
                <span className="bg-gradient-to-r from-luxury-gold via-luxury-ivory to-luxury-gold bg-clip-text text-transparent">
                  THE INTELLIGENCE OF SERVICE.
                </span>
              </h1>

              <p className="font-sans text-lg sm:text-xl text-luxury-muted max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '200ms' }}>
                One destination for exceptional dining, intelligent restaurant management and seamless kitchen operations.
              </p>
            </div>

            {/* Three Destination Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {destinations.map((destination, index) => (
                <DestinationCard
                  key={destination.id}
                  {...destination}
                  index={index}
                  isVisible={visibleCards.has(index)}
                />
              ))}
            </div>

            {/* Bottom Note */}
            <div
              className="mt-16 text-center"
              style={{
                opacity: showContent ? 1 : 0,
                transition: 'opacity 0.6s ease-out 0.8s',
              }}
            >
              <div className="flex items-center justify-center gap-4 text-luxury-muted text-sm">
                <span className="flex items-center gap-1">
                  <MousePointer className="h-4 w-4" />
                  <span>Desktop</span>
                </span>
                <span className="w-px h-4 bg-luxury-charcoal" />
                <span className="flex items-center gap-1">
                  <Smartphone className="h-4 w-4" />
                  <span>Mobile</span>
                </span>
                <span className="w-px h-4 bg-luxury-charcoal" />
                <span className="flex items-center gap-1">
                  <Tablet className="h-4 w-4" />
                  <span>Tablet</span>
                </span>
              </div>
              <p className="mt-4 font-sans text-xs text-luxury-muted/60">
                Secure • Real-time • Multi-device • Production Ready
              </p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="fixed bottom-0 left-0 right-0 z-40 px-6 py-6 border-t border-luxury-charcoal">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-sans text-xs text-luxury-muted text-center sm:text-left">
              © 2024 THE URBAN PLATE. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-luxury-muted">
              <a href="/privacy" className="hover:text-luxury-gold transition-colors">Privacy</a>
              <a href="/terms" className="hover:text-luxury-gold transition-colors">Terms</a>
              <a href="/contact" className="hover:text-luxury-gold transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

interface DestinationCardProps {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  iconBg: string
  borderColor: string
  hoverColor: string
  route: string
  buttonText: string
  features: string[]
  requiresAuth: boolean
  demo?: boolean
  index: number
  isVisible: boolean
}

function DestinationCard({
  title,
  description,
  icon: Icon,
  iconBg,
  borderColor,
  hoverColor,
  route,
  buttonText,
  features,
  requiresAuth,
  demo,
  index,
  isVisible,
}: DestinationCardProps) {
  return (
    <Link
      href={route}
      className={`relative group block card-luxury-elevated ${borderColor} ${hoverColor} rounded-2xl overflow-hidden transition-all duration-500`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease-out ${index * 100 + 300}ms, transform 0.6s ease-out ${index * 100 + 300}ms`,
      }}
    >
      {/* Card Background Accent */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-transparent group-hover:from-luxury-gold/5 group-hover:to-luxury-orange/5 transition-all duration-500"
        aria-hidden="true"
      />

      {/* Top Accent Bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      <div className="relative p-8 flex flex-col h-full">
        {/* Icon */}
        <div
          className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${iconBg} shadow-lg group-hover:scale-110 group-hover:shadow-gold-lg`}
          aria-hidden="true"
        >
          <Icon className="h-8 w-8 text-luxury-midnight" />
        </div>

        {/* Title & Description */}
        <div className="mb-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-luxury-ivory mb-3 leading-tight">
            {title}
          </h2>
          <p className="font-sans text-luxury-muted leading-relaxed">
            {description}
          </p>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8 flex-1">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3 text-luxury-muted/80 text-sm group-hover:text-luxury-ivory transition-colors">
              <div className="w-5 h-5 rounded-lg bg-luxury-charcoal border border-luxury-gold/30 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-luxury-gold group-hover:bg-luxury-gold/10">
                <span className="text-luxury-gold text-xs">✓</span>
              </div>
              <span className="font-sans">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="pt-4 border-t border-luxury-charcoal">
          <div className="flex items-center justify-between">
            <Button
              className={`btn-luxury-primary w-full sm:w-auto ${demo ? 'bg-gradient-to-r from-luxury-gold/80 to-luxury-gold-metallic/80' : ''}`}
              size="lg"
            >
              <span className="flex items-center gap-2">
                {buttonText}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Button>

            {requiresAuth && (
              <div className="flex items-center gap-1 text-luxury-muted/60 text-xs hidden sm:flex">
                <Lock className="h-3 w-3" />
                <span>Secure</span>
              </div>
            )}

            {demo && (
              <div className="flex items-center gap-1 text-luxury-orange/80 text-xs font-medium hidden sm:flex">
                <Sparkles className="h-3 w-3 animate-pulse" />
                <span>DEMO</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

