'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Loader2, Save, ChefHat, Utensils, CreditCard, Bell } from 'lucide-react'
import { toast } from 'sonner'

interface Settings {
  name: string
  slug: string
  description: string
  address: string
  phone: string
  email: string
  gstNumber: string
  gstRate: number
  serviceCharge: number
  currency: string
  timezone: string
  open: boolean
  prepTimeMinutes: number
  allowPhone: boolean
  payAtCounter: boolean
  onlinePayments: boolean
  openingTime: string
  closingTime: string
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data.settings)
      }
    } catch (error) {
      console.error('Fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: any) => {
    setSettings(prev => prev ? { ...prev, [field]: value } : null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!settings) return
    setSaving(true)
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      if (response.ok) {
        toast.success('Settings saved')
      }
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Failed to save')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Utensils className="h-6 w-6" />
          Settings
        </h1>
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <Utensils className="h-6 w-6" />
        Restaurant Settings
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Restaurant Name *</Label>
                <Input id="name" value={settings?.name || ''} onChange={e => handleChange('name', e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="slug">Slug *</Label>
                <Input id="slug" value={settings?.slug || ''} onChange={e => handleChange('slug', e.target.value)} required />
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                value={settings?.description || ''}
                onChange={e => handleChange('description', e.target.value)}
                className="w-full p-3 border rounded-lg"
                rows={3}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="address">Address</Label>
                <Input id="address" value={settings?.address || ''} onChange={e => handleChange('address', e.target.value)} />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={settings?.phone || ''} onChange={e => handleChange('phone', e.target.value)} />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={settings?.email || ''} onChange={e => handleChange('email', e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Business Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Business Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="gstNumber">GST Number</Label>
                <Input id="gstNumber" value={settings?.gstNumber || ''} onChange={e => handleChange('gstNumber', e.target.value)} />
              </div>
              <div>
                <Label htmlFor="gstRate">GST Rate (%)</Label>
                <Input id="gstRate" type="number" step="0.1" value={settings?.gstRate || 18} onChange={e => handleChange('gstRate', parseFloat(e.target.value))} />
              </div>
              <div>
                <Label htmlFor="serviceCharge">Service Charge (%)</Label>
                <Input id="serviceCharge" type="number" step="0.1" value={settings?.serviceCharge || 8} onChange={e => handleChange('serviceCharge', parseFloat(e.target.value))} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Input id="currency" value={settings?.currency || '₹'} onChange={e => handleChange('currency', e.target.value)} />
              </div>
              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Input id="timezone" value={settings?.timezone || 'Asia/Kolkata'} onChange={e => handleChange('timezone', e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Operating Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Operating Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <Label htmlFor="openingTime">Opening Time</Label>
                <Input id="openingTime" type="time" value={settings?.openingTime || '11:00'} onChange={e => handleChange('openingTime', e.target.value)} />
              </div>
              <div>
                <Label htmlFor="closingTime">Closing Time</Label>
                <Input id="closingTime" type="time" value={settings?.closingTime || '22:00'} onChange={e => handleChange('closingTime', e.target.value)} />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer w-full">
                  <input
                    type="checkbox"
                    checked={settings?.open || true}
                    onChange={e => handleChange('open', e.target.checked)}
                    className="h-4 w-4"
                  />
                  <span>Restaurant Open</span>
                </label>
              </div>
              <div>
                <Label htmlFor="prepTimeMinutes">Default Prep Time (min)</Label>
                <Input id="prepTimeMinutes" type="number" value={settings?.prepTimeMinutes || 25} onChange={e => handleChange('prepTimeMinutes', parseInt(e.target.value))} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ChefHat className="h-5 w-5" />
              Features
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings?.allowPhone || false}
                  onChange={e => handleChange('allowPhone', e.target.checked)}
                  className="h-4 w-4"
                />
                <span>Allow Phone Orders</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings?.payAtCounter !== false}
                  onChange={e => handleChange('payAtCounter', e.target.checked)}
                  className="h-4 w-4"
                />
                <span>Pay at Counter</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings?.onlinePayments || false}
                  onChange={e => handleChange('onlinePayments', e.target.checked)}
                  className="h-4 w-4"
                />
                <span>Online Payments</span>
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={saving} className="gap-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </form>
    </div>
  )
}