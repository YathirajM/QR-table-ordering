import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    // Verify kitchen session
    const sessionToken = req.cookies.get('kitchen_auth')?.value
    const restaurantId = req.cookies.get('restaurant_id')?.value

    if (!sessionToken || !restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify kitchen session
    const setting = await prisma.restaurantSetting.findUnique({
      where: { restaurantId_key: { restaurantId, key: 'kitchen_session' } },
    })

    if (!setting) {
      return NextResponse.json({ error: 'Invalid session' }, { status: 401 })
    }

    const session = JSON.parse(setting.value)
    if (session.token !== sessionToken || new Date(session.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'Session expired' }, { status: 401 })
    }

    // Get active orders (not completed or cancelled)
    const orders = await prisma.order.findMany({
      where: {
        restaurantId,
        status: {
          notIn: ['COMPLETED', 'CANCELLED'],
        },
      },
      include: {
        items: {
          include: {
            product: true,
            customizations: { include: { variant: true } },
            addOns: { include: { addOn: true } },
          },
        },
        table: true,
      },
      orderBy: { createdAt: 'asc' },
    })

    return NextResponse.json({ orders })
  } catch (error) {
    console.error('KDS fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}