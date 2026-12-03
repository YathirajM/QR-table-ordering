import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const token = req.nextUrl.searchParams.get('token')
    if (!token) {
      return NextResponse.json({ error: 'Token required' }, { status: 400 })
    }

    // Handle demo tokens - ONLY for demo restaurants
    if (token.startsWith('demo-token-')) {
      const tableNum = token.replace('demo-token-', '')
      const restaurant = await prisma.restaurant.findFirst({
        where: { slug: 'urban-plate', isDemo: true },
      })
      if (restaurant) {
        const table = await prisma.table.findFirst({
          where: { restaurantId: restaurant.id, number: tableNum },
        })
        if (table) {
          return NextResponse.json({
            valid: true,
            table: {
              id: table.id,
              name: table.name,
              number: table.number,
              capacity: table.capacity,
              isActive: table.isActive,
            },
            restaurantId: restaurant.id,
          })
        }
        return NextResponse.json({ error: 'Demo table not found' }, { status: 404 })
      }
      return NextResponse.json({ error: 'Demo restaurant not configured' }, { status: 404 })
    }

    const qrToken = await prisma.qRToken.findFirst({
      where: {
        token,
      },
      include: {
        table: true,
      },
    })

    if (!qrToken) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 404 })
    }

    if (!qrToken.table.isActive) {
      return NextResponse.json({ error: 'Table is not active' }, { status: 403 })
    }

    return NextResponse.json({
      valid: true,
      table: {
        id: qrToken.table.id,
        name: qrToken.table.name,
        number: qrToken.table.number,
        capacity: qrToken.table.capacity,
        isActive: qrToken.table.isActive,
      },
      restaurantId: qrToken.restaurantId,
    })
  } catch (error) {
    console.error('QR verification error:', error)
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}