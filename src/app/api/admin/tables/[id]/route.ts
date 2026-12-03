import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await req.json()

    const table = await prisma.table.update({
      where: { id, restaurantId },
      data: body,
      include: { qrToken: true },
    })

    return NextResponse.json({ table })
  } catch (error) {
    console.error('Table update error:', error)
    return NextResponse.json({ error: 'Failed to update table' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    // Delete associated QR token first
    await prisma.qRToken.deleteMany({ where: { tableId: id } })
    await prisma.table.delete({ where: { id, restaurantId } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Table delete error:', error)
    return NextResponse.json({ error: 'Failed to delete table' }, { status: 500 })
  }
}