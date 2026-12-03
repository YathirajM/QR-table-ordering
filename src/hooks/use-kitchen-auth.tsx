'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

interface KitchenAuthResult {
  success: boolean
  error?: string
  restaurantId?: string
}

interface KitchenAuthState {
  authenticated: boolean
  restaurantId: string | null
  restaurant: { id: string; name: string; slug: string } | null
}

export function useKitchenAuth() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const [restaurantId, setRestaurantId] = useState<string | null>(null)
  const [restaurant, setRestaurant] = useState<KitchenAuthState['restaurant']>(null)

  const checkAuth = useCallback(async () => {
    try {
      const response = await fetch('/api/kitchen/me', {
        headers: { 'Cache-Control': 'no-cache' },
      })

      const data = await response.json()

      if (response.ok && data.authenticated) {
        setAuthenticated(true)
        setRestaurantId(data.restaurantId)
        setRestaurant(data.restaurant)
      } else {
        setAuthenticated(false)
        setRestaurantId(null)
        setRestaurant(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setAuthenticated(false)
      setRestaurantId(null)
      setRestaurant(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  const login = async (pin: string, restaurantSlug?: string): Promise<KitchenAuthResult> => {
    setIsLoading(true)

    try {
      const response = await fetch('/api/kitchen/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, restaurantSlug }),
      })

      const data = await response.json()

      if (!response.ok) {
        return { success: false, error: data.error || 'Invalid PIN' }
      }

      setAuthenticated(true)
      setRestaurantId(data.restaurantId)

      // Fetch restaurant info
      const meResponse = await fetch('/api/kitchen/me')
      const meData = await meResponse.json()
      if (meData.authenticated) {
        setRestaurant(meData.restaurant)
      }

      return { success: true, restaurantId: data.restaurantId }
    } catch (error) {
      return { success: false, error: 'Network error' }
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await fetch('/api/kitchen/logout', { method: 'POST' })
    } catch {
      // Ignore logout errors
    }
    setAuthenticated(false)
    setRestaurantId(null)
    setRestaurant(null)
    router.push('/kitchen-login')
  }

  return { login, logout, isLoading, authenticated, restaurantId, restaurant }
}