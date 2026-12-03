import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const sessionToken = req.cookies.get('kitchen_auth')?.value
    const restaurantId = req.cookies.get('restaurant_id')?.value

    if (sessionToken && restaurantId) {
      // Clear kitchen session
      await prisma.restaurantSetting.deleteMany({
        where: { restaurantId, key: 'kitchen_session' },
      })
    }

    const response = NextResponse.json({ success: true })

    response.cookies.set('kitchen_auth', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/',
    })
    response.cookies.set('restaurant_id', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 0,
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Kitchen logout error:', error)
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 })
  }
}