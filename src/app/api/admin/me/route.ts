import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const sessionToken = req.cookies.get('admin_session')?.value
    const restaurantId = req.cookies.get('restaurant_id')?.value

    if (!sessionToken || !restaurantId) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    // Verify session
    const setting = await prisma.restaurantSetting.findUnique({
      where: { restaurantId_key: { restaurantId, key: 'admin_session' } },
    })

    if (!setting) {
      return NextResponse.json({ error: 'Invalid session' }, { status: 401 })
    }

    const session = JSON.parse(setting.value)
    if (session.token !== sessionToken || new Date(session.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'Session expired' }, { status: 401 })
    }

    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    })

    return NextResponse.json({ authenticated: true, restaurantId, restaurant })
  } catch (error) {
    return NextResponse.json({ error: 'Auth check failed' }, { status: 500 })
  }
}