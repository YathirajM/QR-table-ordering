'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Table as TableIcon,
  QrCode,
  Smartphone,
  ArrowRight,
  CheckCircle,
  Loader2,
  Zap,
  Shield,
  Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

const demoTables = [
  { number: '1', name: 'Window Table', capacity: 2, qrToken: 'demo-token-1' },
  { number: '2', name: 'Corner Booth', capacity: 4, qrToken: 'demo-token-2' },
  { number: '3', name: 'Center Table', capacity: 4, qrToken: 'demo-token-3' },
  { number: '4', name: 'Private Dining', capacity: 6, qrToken: 'demo-token-4' },
  { number: '5', name: 'Bar Counter', capacity: 2, qrToken: 'demo-token-5' },
  { number: '6', name: 'Terrace View', capacity: 4, qrToken: 'demo-token-6' },
  { number: '7', name: 'Family Table', capacity: 8, qrToken: 'demo-token-7' },
  { number: '8', name: 'Chef\'s Table', capacity: 4, qrToken: 'demo-token-8' },
]

export default function DemoSelectPage() {
  const router = useRouter()
  const [selectedTable, setSelectedTable] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())

  useEffect(() => {
    setMounted(true)
    // Staggered entrance animation
    demoTables.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards(prev => new Set([...prev, index]))
      }, index * 80)
    })
  }, [])

  const handleTableSelect = async (table: typeof demoTables[0]) => {
    setSelectedTable(table.number)
    setLoading(true)
    // Navigate to QR menu with demo token
    router.push(`/qr/${table.qrToken}?demo=true`)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-luxury-midnight flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-luxury-gold to-luxury-gold-metallic flex items-center justify-center animate-pulse-gold">
            <TableIcon className="h-8 w-8 text-luxury-midnight" />
          </div>
          <p className="text-luxury-muted">Loading demo experience...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-luxury-midnight relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-midnight-gradient" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-luxury-gold/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-luxury-orange/10 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23D4AF62\' fill-opacity=\'0.02\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-midnight/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
          <div className="container mx-auto flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-luxury-gold to-luxury-gold-metallic flex items-center justify-center shadow-gold">
                <TableIcon className="h-6 w-6 text-luxury-midnight" />
              </div>
              <span className="font-display text-xl font-bold text-luxury-ivory tracking-tight">THE URBAN PLATE</span>
            </Link>

            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-luxury-gold/30 text-luxury-gold bg-luxury-gold/10">
                <Zap className="h-3 w-3 mr-1" />
                DEMO MODE
              </Badge>
              <Link href="/" className="btn-luxury-ghost hidden sm:block">
                Back to Portal
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center pt-20 pb-20 px-4">
          <div className="container mx-auto max-w-5xl w-full">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-luxury-charcoal border border-luxury-orange/30 mb-6">
                <span className="font-sans text-xs text-luxury-orange tracking-widest uppercase">Demo Experience</span>
                <div className="w-px h-4 bg-gradient-to-b from-transparent via-luxury-orange to-transparent animate-pulse" />
                <span className="font-sans text-xs text-luxury-muted tracking-widest uppercase">No QR Code Needed</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-luxury-ivory leading-tight tracking-tight mb-6">
                Choose Your
                <br />
                <span className="bg-gradient-to-r from-luxury-gold via-luxury-ivory to-luxury-gold bg-clip-text text-transparent">
                  Table
                </span>
              </h1>

              <p className="font-sans text-lg sm:text-xl text-luxury-muted max-w-2xl mx-auto leading-relaxed">
                Select a table to experience the complete customer journey — from browsing the menu to receiving your digital receipt.
              </p>
            </div>

            {/* Table Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {demoTables.map((table, index) => (
                <DemoTableCard
                  key={table.qrToken}
                  table={table}
                  index={index}
                  isSelected={selectedTable === table.number}
                  isVisible={visibleCards.has(index)}
                  onSelect={handleTableSelect}
                  disabled={loading}
                />
              ))}
            </div>

            {/* Info Section */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
              <InfoCard
                icon={Smartphone}
                title="Mobile First"
                description="Optimized for phone ordering with touch-friendly interactions and smooth animations."
                color="luxury-gold"
              />
              <InfoCard
                icon={QrCode}
                title="QR Powered"
                description="In production, scan the QR code on your table to instantly open the menu — no app download needed."
                color="luxury-orange"
              />
              <InfoCard
                icon={Shield}
                title="Secure & Private"
                description="Each table has a unique encrypted token. No personal data required for ordering."
                color="luxury-gold"
              />
            </div>

            {/* Production Note */}
            <div className="mt-12 p-6 rounded-2xl bg-luxury-charcoal border border-luxury-gold/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-luxury-gold/10 flex items-center justify-center flex-shrink-0">
                  <Globe className="h-6 w-6 text-luxury-gold" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-luxury-ivory mb-2">Production Deployment</h3>
                  <p className="font-sans text-luxury-muted text-sm leading-relaxed">
                    In production, customers scan the physical QR code on their table. The QR token uniquely identifies their table and restaurant —
                    they cannot switch tables or access other tables' orders. Demo mode simulates this by letting you choose any table.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="px-6 py-6 border-t border-luxury-charcoal">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="font-sans text-xs text-luxury-muted">
              © 2024 THE URBAN PLATE. Demo experience — no real orders placed.
            </p>
            <div className="flex items-center gap-6 text-xs text-luxury-muted">
              <Link href="/" className="hover:text-luxury-gold transition-colors">Portal</Link>
              <Link href="/admin/login" className="hover:text-luxury-gold transition-colors">Admin Login</Link>
              <Link href="/kitchen-login" className="hover:text-luxury-gold transition-colors">Kitchen Login</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

interface DemoTableCardProps {
  table: typeof demoTables[0]
  index: number
  isSelected: boolean
  isVisible: boolean
  onSelect: (table: typeof demoTables[0]) => void
  disabled: boolean
}

function DemoTableCard({ table, index, isSelected, isVisible, onSelect, disabled }: DemoTableCardProps) {
  return (
    <button
      onClick={() => !disabled && onSelect(table)}
      disabled={disabled}
      className={`relative group card-luxury-elevated border-luxury-charcoal rounded-2xl overflow-hidden transition-all duration-500 h-full flex flex-col
        ${isSelected ? 'border-luxury-gold shadow-gold ring-2 ring-luxury-gold/20' : 'hover:border-luxury-gold/50 hover:shadow-gold'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease-out ${index * 80}ms, transform 0.5s ease-out ${index * 80}ms`,
      }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 to-luxury-orange/5 pointer-events-none" aria-hidden="true" />
      )}

      <div className="relative p-6 flex flex-col h-full">
        {/* Table Number & Icon */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-luxury-gold to-luxury-gold-metallic flex items-center justify-center shadow-gold">
              <TableIcon className="h-6 w-6 text-luxury-midnight" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-luxury-ivory">Table {table.number}</p>
              <p className="font-sans text-xs text-luxury-muted">{table.name}</p>
            </div>
          </div>

          {isSelected && (
            <div className="w-8 h-8 rounded-full bg-luxury-gold flex items-center justify-center animate-scale-in">
              <CheckCircle className="h-5 w-5 text-luxury-midnight" />
            </div>
          )}
        </div>

        {/* Capacity */}
        <div className="flex items-center gap-2 text-luxury-muted text-sm mb-6">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-luxury-gold" />
            <span>{table.capacity} guests</span>
          </span>
        </div>

        {/* QR Code Preview */}
        <div className="flex-1 flex items-center justify-center mb-6">
          <div className="w-32 h-32 bg-luxury-charcoal rounded-lg flex items-center justify-center border border-luxury-charcoal relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' fill=\'%231D1D1D\'/%3E%3Crect x=\'10\' y=\'10\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'30\' y=\'10\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'50\' y=\'10\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'70\' y=\'10\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'10\' y=\'30\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'50\' y=\'30\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'70\' y=\'30\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'10\' y=\'50\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'30\' y=\'50\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'70\' y=\'50\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'10\' y=\'70\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'30\' y=\'70\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3Crect x=\'50\' y=\'70\' width=\'10\' height=\'10\' fill=\'%23D4AF62\'/%3E%3C/svg%3E')] bg-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/80 to-transparent" />
            <QrCode className="h-8 w-8 text-luxury-gold/50 relative z-10" />
          </div>
        </div>

        {/* CTA */}
        <div className="pt-4 border-t border-luxury-charcoal">
          <Button
            className={`btn-luxury-primary w-full ${isSelected ? 'bg-gradient-to-r from-luxury-gold to-luxury-gold-metallic' : ''}`}
            disabled={disabled}
            size="lg"
          >
            <span className="flex items-center justify-center gap-2">
              {isSelected ? (
                <>
                  <CheckCircle className="h-5 w-5" />
                  Selected — Tap to Enter
                </>
              ) : (
                <>
                  <span>Enter as Table {table.number}</span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </span>
          </Button>

          {disabled && (
            <div className="absolute inset-0 bg-luxury-midnight/80 flex items-center justify-center rounded-2xl z-10">
              <Loader2 className="h-8 w-8 animate-spin text-luxury-gold" />
            </div>
          )}
        </div>
      </div>
    </button>
  )
}

interface InfoCardProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  color: 'luxury-gold' | 'luxury-orange'
}

function InfoCard({ icon: Icon, title, description, color }: InfoCardProps) {
  const colorClasses = {
    'luxury-gold': 'text-luxury-gold bg-luxury-gold/10 border-luxury-gold/30',
    'luxury-orange': 'text-luxury-orange bg-luxury-orange/10 border-luxury-orange/30',
  }

  return (
    <Card className={`card-luxury ${colorClasses[color]} h-full`}>
      <CardContent className="p-6">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `linear-gradient(135deg, ${color === 'luxury-gold' ? '#D4AF62' : '#D97736'}, ${color === 'luxury-gold' ? '#C6A15B' : '#B8652E'})` }}>
          <Icon className="h-6 w-6 text-luxury-midnight" />
        </div>
        <h3 className="font-display text-xl font-bold text-luxury-ivory mb-2">{title}</h3>
        <p className="font-sans text-luxury-muted text-sm leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  )
}