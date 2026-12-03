import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

const statusFlow = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'SERVED', 'COMPLETED']

function isValidTransition(currentStatus: string, newStatus: string): boolean {
  const currentIndex = statusFlow.indexOf(currentStatus)
  const newIndex = statusFlow.indexOf(newStatus)
  // Only allow forward transitions (next status) or CANCELLED from any state
  if (newStatus === 'CANCELLED') return true
  return newIndex === currentIndex + 1
}

async function verifyKitchenAuth(req: NextRequest): Promise<{ restaurantId: string } | null> {
  const sessionToken = req.cookies.get('kitchen_auth')?.value
  const restaurantId = req.cookies.get('restaurant_id')?.value

  if (!sessionToken || !restaurantId) {
    return null
  }

  const setting = await prisma.restaurantSetting.findUnique({
    where: { restaurantId_key: { restaurantId, key: 'kitchen_session' } },
  })

  if (!setting) {
    return null
  }

  const session = JSON.parse(setting.value)
  if (session.token !== sessionToken || new Date(session.expiresAt) < new Date()) {
    return null
  }

  return { restaurantId }
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
            customizations: { include: { variant: true } },
            addOns: { include: { addOn: true } },
          },
        },
        table: true,
        coupon: true,
      },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    return NextResponse.json({ order })
  } catch (error) {
    console.error('Order fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch order' }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verify kitchen authentication
    const auth = await verifyKitchenAuth(req)
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await req.json()
    const { status } = body

    if (!status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 })
    }

    // Fetch order to verify ownership and current status
    const order = await prisma.order.findUnique({
      where: { id },
      select: { restaurantId: true, status: true },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // Verify restaurant ownership
    if (order.restaurantId !== auth.restaurantId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Validate status transition (no backward transitions)
    if (!isValidTransition(order.status, status)) {
      return NextResponse.json({
        error: `Invalid status transition from ${order.status} to ${status}`
      }, { status: 400 })
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        status,
        ...(status === 'READY' && { readyAt: new Date() }),
        ...(status === 'SERVED' && { servedAt: new Date() }),
        ...(status === 'COMPLETED' && { completedAt: new Date() }),
        ...(status === 'CANCELLED' && { rejectedAt: new Date() }),
      },
      include: {
        items: { include: { product: true } },
        table: true,
      },
    })

    return NextResponse.json({ order: updatedOrder })
  } catch (error) {
    console.error('Order update error:', error)
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
  }
}