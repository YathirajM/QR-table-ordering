import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const tables = await prisma.table.findMany({
      where: { restaurantId },
      include: {
        qrToken: true,
      },
      orderBy: { number: 'asc' },
    })

    return NextResponse.json({ tables })
  } catch (error) {
    console.error('Tables fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch tables' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { name, number, capacity, isActive } = body

    const table = await prisma.table.create({
      data: {
        restaurantId,
        name,
        number,
        capacity: capacity || 4,
        isActive: isActive !== false,
      },
      include: { qrToken: true },
    })

    return NextResponse.json({ table })
  } catch (error) {
    console.error('Table create error:', error)
    return NextResponse.json({ error: 'Failed to create table' }, { status: 500 })
  }
}