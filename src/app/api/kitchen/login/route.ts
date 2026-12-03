import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { pin, restaurantSlug } = body

    if (!pin || pin.length !== 4) {
      return NextResponse.json({ error: 'Invalid PIN format' }, { status: 400 })
    }

    // Get restaurant - same as admin login flow
    let restaurantId: string | undefined

    // Try by slug first (demo/production)
    if (restaurantSlug) {
      const restaurant = await prisma.restaurant.findFirst({
        where: { slug: restaurantSlug },
      })
      if (restaurant) {
        restaurantId = restaurant.id
      }
    }

    // Fallback to cookie-based auth (admin session)
    const adminRestaurantId = req.cookies.get('restaurant_id')?.value
    if (adminRestaurantId && !restaurantId) {
      restaurantId = adminRestaurantId
    }

    // If we still don't have a restaurant, use default Urban Plate
    if (!restaurantId) {
      const defaultRestaurant = await prisma.restaurant.findFirst({
        where: { slug: 'urban-plate' },
      })
      if (defaultRestaurant) {
        restaurantId = defaultRestaurant.id
      }
    }

    if (!restaurantId) {
      return NextResponse.json({ error: 'Restaurant not configured' }, { status: 403 })
    }

    // Get kitchen PIN for this restaurant (stored in settings)
    const kitchenPinSetting = await prisma.restaurantSetting.findFirst({
      where: {
        restaurantId,
        key: 'kitchen_pin',
      },
    })

    const expectedPin = kitchenPinSetting?.value || process.env.KITCHEN_PIN

    if (!expectedPin) {
      console.error('KITCHEN_PIN not configured and no kitchen_pin setting for restaurant')
      return NextResponse.json({ error: 'Kitchen access not configured' }, { status: 503 })
    }

    if (pin !== expectedPin) {
      return NextResponse.json({ error: 'Invalid PIN' }, { status: 401 })
    }

    // Generate kitchen session token
    const sessionToken = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 8 * 60 * 60 * 1000) // 8 hours

    // Store kitchen session
    await prisma.restaurantSetting.upsert({
      where: { restaurantId_key: { restaurantId, key: 'kitchen_session' } },
      create: {
        restaurantId,
        key: 'kitchen_session',
        value: JSON.stringify({ token: sessionToken, expiresAt: expiresAt.toISOString(), employeeId: null }),
      },
      update: {
        value: JSON.stringify({ token: sessionToken, expiresAt: expiresAt.toISOString(), employeeId: null }),
      },
    })

    const response = NextResponse.json({
      success: true,
      restaurantId,
      message: 'Kitchen access granted',
    })

    response.cookies.set('kitchen_auth', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 8, // 8 hours
      path: '/',
    })
    response.cookies.set('restaurant_id', restaurantId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Kitchen login error:', error)
    return NextResponse.json({ error: 'Login failed' }, { status: 500 })
  }
}