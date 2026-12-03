import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const [todayOrders, todayRevenue, pendingOrders, completedOrders] = await Promise.all([
      prisma.order.count({
        where: {
          restaurantId,
          createdAt: { gte: today, lt: tomorrow },
        },
      }),
      prisma.order.aggregate({
        where: {
          restaurantId,
          createdAt: { gte: today, lt: tomorrow },
          paymentStatus: 'PAID',
        },
        _sum: { total: true },
      }),
      prisma.order.count({
        where: {
          restaurantId,
          status: { in: ['PENDING', 'ACCEPTED', 'PREPARING'] },
        },
      }),
      prisma.order.count({
        where: {
          restaurantId,
          status: 'COMPLETED',
          createdAt: { gte: today, lt: tomorrow },
        },
      }),
    ])

    return NextResponse.json({
      stats: {
        todayOrders,
        todayRevenue: todayRevenue._sum.total || 0,
        pendingOrders,
        completedOrders,
      },
    })
  } catch (error) {
    console.error('Stats fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}