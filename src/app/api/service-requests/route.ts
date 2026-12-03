import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// POST /api/service-requests - Create a new service request
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { requestType, customerName, customerPhone } = body

    if (!requestType) {
      return NextResponse.json({ error: 'requestType is required' }, { status: 400 })
    }

    const validTypes = ['waiter', 'water', 'cutlery', 'bill', 'assistance']
    if (!validTypes.includes(requestType)) {
      return NextResponse.json({ error: 'Invalid request type' }, { status: 400 })
    }

    // Get restaurant ID from cookie
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const serviceRequest = await prisma.serviceRequest.create({
      data: {
        restaurantId,
        requestType,
        customerName,
        customerPhone,
        status: 'pending',
      },
    })

    return NextResponse.json({ success: true, serviceRequest })
  } catch (error) {
    console.error('Service request creation error:', error)
    return NextResponse.json({ error: 'Failed to create service request' }, { status: 500 })
  }
}

// GET /api/service-requests - Fetch pending service requests for restaurant
export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const requests = await prisma.serviceRequest.findMany({
      where: { restaurantId, status: 'pending' },
      orderBy: { createdAt: 'asc' },
    })

    return NextResponse.json({ serviceRequests: requests })
  } catch (error) {
    console.error('Service request fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch service requests' }, { status: 500 })
  }
}
