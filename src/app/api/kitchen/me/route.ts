import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const sessionToken = req.cookies.get('kitchen_auth')?.value
    const restaurantId = req.cookies.get('restaurant_id')?.value

    if (!sessionToken || !restaurantId) {
      return NextResponse.json({ authenticated: false, error: 'Not authenticated' }, { status: 401 })
    }

    // Verify kitchen session
    const setting = await prisma.restaurantSetting.findUnique({
      where: { restaurantId_key: { restaurantId, key: 'kitchen_session' } },
    })

    if (!setting) {
      return NextResponse.json({ authenticated: false, error: 'Invalid session' }, { status: 401 })
    }

    const session = JSON.parse(setting.value)
    if (session.token !== sessionToken || new Date(session.expiresAt) < new Date()) {
      return NextResponse.json({ authenticated: false, error: 'Session expired' }, { status: 401 })
    }

    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    })

    return NextResponse.json({ authenticated: true, restaurantId, restaurant })
  } catch (error) {
    console.error('Kitchen auth check error:', error)
    return NextResponse.json({ authenticated: false, error: 'Auth check failed' }, { status: 500 })
  }
}