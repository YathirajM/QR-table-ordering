import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const searchParams = req.nextUrl.searchParams
    const from = searchParams.get('from') ? new Date(searchParams.get('from')!) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    const to = searchParams.get('to') ? new Date(searchParams.get('to')!) : new Date()

    const where = {
      restaurantId,
      createdAt: { gte: from, lte: to },
    }

    const [
      orders,
      revenueAgg,
      dailyStats,
      topProducts,
      categoryStats,
      paymentMethods,
    ] = await Promise.all([
      prisma.order.count({ where }),
      prisma.order.aggregate({
        where: { ...where, paymentStatus: 'PAID' },
        _sum: { total: true },
      }),
      prisma.$queryRaw`
        SELECT DATE("createdAt") as date, COUNT(*) as orders, SUM("total") as revenue
        FROM "Order"
        WHERE "restaurantId" = ${restaurantId} AND "createdAt" >= ${from} AND "createdAt" <= ${to}
        GROUP BY DATE("createdAt")
        ORDER BY date ASC
      `,
      prisma.$queryRaw`
        SELECT p.name, SUM(oi.quantity) as quantity, SUM(oi.quantity * oi.price) as revenue
        FROM "OrderItem" oi
        JOIN "Product" p ON oi."productId" = p.id
        JOIN "Order" o ON oi."orderId" = o.id
        WHERE o."restaurantId" = ${restaurantId} AND o."createdAt" >= ${from} AND o."createdAt" <= ${to}
        GROUP BY p.name
        ORDER BY quantity DESC
        LIMIT 10
      `,
      prisma.$queryRaw`
        SELECT c.name, COUNT(DISTINCT o.id) as orders, SUM(oi.quantity * oi.price) as revenue
        FROM "OrderItem" oi
        JOIN "Product" p ON oi."productId" = p.id
        JOIN "Category" c ON p."categoryId" = c.id
        JOIN "Order" o ON oi."orderId" = o.id
        WHERE o."restaurantId" = ${restaurantId} AND o."createdAt" >= ${from} AND o."createdAt" <= ${to}
        GROUP BY c.name
        ORDER BY revenue DESC
      `,
      prisma.order.groupBy({
        by: ['paymentMethod'],
        where: { ...where, paymentStatus: 'PAID' },
        _count: { paymentMethod: true },
        _sum: { total: true },
      }),
    ])

    return NextResponse.json({
      analytics: {
        overview: {
          totalOrders: orders,
          totalRevenue: Number(revenueAgg._sum.total || 0),
          avgOrderValue: orders > 0 ? Number(revenueAgg._sum.total || 0) / orders : 0,
          totalCustomers: 0, // Would need customer tracking
        },
        dailyStats: (dailyStats as any[]).map(d => ({
          date: d.date,
          orders: Number(d.orders),
          revenue: Number(d.revenue || 0),
        })),
        topProducts: (topProducts as any[]).map(p => ({
          name: p.name,
          quantity: Number(p.quantity),
          revenue: Number(p.revenue || 0),
        })),
        categoryStats: (categoryStats as any[]).map(c => ({
          name: c.name,
          orders: Number(c.orders),
          revenue: Number(c.revenue || 0),
        })),
        paymentMethods: paymentMethods.map(pm => ({
          method: pm.paymentMethod,
          count: pm._count.paymentMethod,
          amount: Number(pm._sum.total || 0),
        })),
      },
    })
  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}