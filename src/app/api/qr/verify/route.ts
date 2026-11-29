import { NextRequest, NextResponse } from 'next/server'

async function getPrisma() {
  try {
    const { prisma } = await import('@/lib/prisma')
    return prisma
  } catch {
    return null
  }
}

export async function GET(req: NextRequest) {
  try {
    const token = req.nextUrl.searchParams.get('token')
    if (!token) {
      return NextResponse.json({ error: 'Token required' }, { status: 400 })
    }

    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Restaurant not identified' }, { status: 401 })
    }

    const prisma = await getPrisma()

    if (!prisma) {
      const parts = token.split('.')
      if (parts.length !== 2) {
        return NextResponse.json({ error: 'Invalid token format' }, { status: 404 })
      }

      const [tableId, signature] = parts
      if (!tableId || !signature) {
        return NextResponse.json({ error: 'Missing token parts' }, { status: 404 })
      }

      return NextResponse.json({
        valid: true,
        table: {
          id: tableId,
          name: `Table ${tableId.slice(-2)}`,
          number: tableId.slice(-2),
          capacity: 4,
          isActive: true,
        },
        restaurantId,
      })
    }

    const qrToken = await prisma.qRToken.findFirst({
      where: {
        token,
        restaurantId,
      },
      include: {
        table: true,
      },
    })

    if (!qrToken) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 404 })
    }

    return NextResponse.json({
      valid: true,
      table: qrToken.table,
      restaurantId: qrToken.restaurantId,
    })
  } catch (error) {
    console.error('QR verification error:', error)
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}