'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ChefHat,
  Shield,
  Loader2,
  AlertCircle,
  CheckCircle,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { useKitchenAuth } from '@/hooks/use-kitchen-auth'

export default function KitchenLoginPage() {
  const router = useRouter()
  const { login, isLoading } = useKitchenAuth()
  const [pin, setPin] = useState('')
  const [displayPin, setDisplayPin] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [loginError, setLoginError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (pin.length !== 4) return

    setLoginError('')
    const result = await login(pin)
    if (result.success) {
      setShowSuccess(true)
      setTimeout(() => {
        router.push('/kitchen-display')
      }, 1500)
    } else {
      setLoginError(result.error || 'Invalid PIN')
    }
  }

  const handlePinChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '')
    if (numericValue.length <= 4) {
      setPin(numericValue)
      setDisplayPin(numericValue.replace(/0/g, '●'))
    }
  }

  const pinInputs = [0, 1, 2, 3]

  return (
    <div className="min-h-screen bg-luxury-midnight relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-midnight-gradient" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-luxury-orange/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-luxury-gold/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23D4AF62\' fill-opacity=\'0.02\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-midnight/80 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-luxury-dark/20" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo / Header */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-luxury-charcoal border border-luxury-orange/30">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-luxury-gold to-luxury-gold-metallic flex items-center justify-center">
                  <Shield className="h-6 w-6 text-luxury-midnight" />
                </div>
                <span className="font-display text-2xl font-bold text-luxury-ivory tracking-tight">THE URBAN PLATE</span>
              </div>
            </Link>

            <h1 className="font-display text-3xl font-bold text-luxury-ivory mb-3">
              Kitchen Access
            </h1>
            <p className="font-sans text-luxury-muted">
              Enter your service PIN to access the Kitchen Display System
            </p>
          </div>

          {/* Login Form */}
          <Card className="card-luxury-elevated border-luxury-charcoal">
            <CardHeader>
              <CardTitle className="font-display text-2xl text-center text-luxury-ivory flex items-center justify-center gap-3">
                <ChefHat className="h-6 w-6 text-luxury-orange" />
                Kitchen Login
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-8">
                {loginError && (
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive text-sm flex items-center gap-3">
                    <AlertCircle className="h-5 w-5 flex-shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                {showSuccess && (
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-700 text-sm flex items-center gap-3 animate-fade-in">
                    <CheckCircle className="h-5 w-5" />
                    <span>Access granted! Redirecting to kitchen display...</span>
                  </div>
                )}

                <div>
                  <Label htmlFor="pin" className="font-sans text-sm font-medium text-luxury-ivory mb-3 block">
                    Enter Your 4-Digit PIN
                  </Label>

                  {/* PIN Input Grid */}
                  <div className="flex justify-center gap-4 mb-6">
                    {pinInputs.map((_, index) => (
                      <div key={index}>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={4}
                          value={displayPin[index] || ''}
                          onChange={(e) => handlePinChange(e.target.value)}
                          className="w-12 h-12 text-center text-2xl font-bold text-luxury-ivory bg-luxury-charcoal border border-luxury-charcoal rounded-xl focus:border-luxury-orange focus:ring-2 focus:ring-luxury-orange/20 transition-all duration-200"
                          placeholder="●"
                          autoFocus
                          disabled={isLoading || showSuccess}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-luxury-muted/70">
                      Enter your kitchen staff PIN (4 digits)
                    </p>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={pin.length !== 4 || isLoading || showSuccess}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                      Accessing Kitchen...
                    </>
                  ) : (
                    <>
                      Open Kitchen Display
                      <ChefHat className="h-5 w-5 ml-2" />
                    </>
                  )}
                </Button>

                <div className="text-center">
                  <Link
                    href="/admin/login"
                    className="text-sm text-luxury-muted hover:text-luxury-gold transition-colors"
                  >
                    Need owner access? Use Owner Login
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <FeatureItem
              icon={Shield}
              title="Secure"
              description="PIN-protected access"
            />
            <FeatureItem
              icon={Zap}
              title="Real-time"
              description="Live order updates"
            />
            <FeatureItem
              icon={CheckCircle}
              title="Offline"
              description="Works offline"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureItem({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
}) {
  return (
    <div className="bg-luxury-charcoal/50 rounded-xl p-4">
      <div className="w-10 h-10 rounded-full bg-luxury-orange/10 flex items-center justify-center mb-2">
        <Icon className="h-5 w-5 text-luxury-orange" />
      </div>
      <p className="font-sans text-xs font-medium text-luxury-ivory">{title}</p>
      <p className="font-sans text-xs text-luxury-muted/70 mt-1">{description}</p>
    </div>
  )
}