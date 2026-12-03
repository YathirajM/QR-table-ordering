import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@urbanplate.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    // Get restaurant ID for session
    const restaurant = await prisma.restaurant.findFirst({
      where: { slug: 'urban-plate' },
    })

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not configured' }, { status: 500 })
    }

    // Create session token
    const sessionToken = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    // Store session in database (using restaurant settings for simplicity)
    await prisma.restaurantSetting.upsert({
      where: { restaurantId_key: { restaurantId: restaurant.id, key: 'admin_session' } },
      create: {
        restaurantId: restaurant.id,
        key: 'admin_session',
        value: JSON.stringify({ token: sessionToken, expiresAt: expiresAt.toISOString() }),
      },
      update: {
        value: JSON.stringify({ token: sessionToken, expiresAt: expiresAt.toISOString() }),
      },
    })

    const response = NextResponse.json({ success: true, restaurantId: restaurant.id })
    response.cookies.set('admin_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    })
    response.cookies.set('restaurant_id', restaurant.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Admin login error:', error)
    return NextResponse.json({ error: 'Login failed' }, { status: 500 })
  }
}