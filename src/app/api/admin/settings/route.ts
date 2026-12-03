import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
      include: { settings: true },
    })

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 })
    }

    const settingsObj = Object.fromEntries(restaurant.settings.map(s => [s.key, s.value]))

    return NextResponse.json({
      settings: {
        ...restaurant,
        openingTime: settingsObj.opening_time || '11:00',
        closingTime: settingsObj.closing_time || '22:00',
      },
    })
  } catch (error) {
    console.error('Settings fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const {
      openingTime,
      closingTime,
      ...restaurantData
    } = body

    // Update restaurant
    await prisma.restaurant.update({
      where: { id: restaurantId },
      data: restaurantData,
    })

    // Update settings
    if (openingTime) {
      await prisma.restaurantSetting.upsert({
        where: { restaurantId_key: { restaurantId, key: 'opening_time' } },
        create: { restaurantId, key: 'opening_time', value: openingTime },
        update: { value: openingTime },
      })
    }
    if (closingTime) {
      await prisma.restaurantSetting.upsert({
        where: { restaurantId_key: { restaurantId, key: 'closing_time' } },
        create: { restaurantId, key: 'closing_time', value: closingTime },
        update: { value: closingTime },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Settings update error:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}