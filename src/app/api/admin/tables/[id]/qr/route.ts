import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateTableToken } from '@/lib/qr'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const table = await prisma.table.findUnique({
      where: { id, restaurantId },
      include: { qrToken: true },
    })

    if (!table) {
      return NextResponse.json({ error: 'Table not found' }, { status: 404 })
    }

    // Generate new token
    const token = await generateTableToken(table.id, restaurantId)

    let qrToken
    if (table.qrToken) {
      qrToken = await prisma.qRToken.update({
        where: { id: table.qrToken.id },
        data: { token },
      })
    } else {
      qrToken = await prisma.qRToken.create({
        data: {
          restaurantId,
          tableId: table.id,
          token,
        },
      })
    }

    return NextResponse.json({ qrToken })
  } catch (error) {
    console.error('QR generation error:', error)
    return NextResponse.json({ error: 'Failed to generate QR code' }, { status: 500 })
  }
}