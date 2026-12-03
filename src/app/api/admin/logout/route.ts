import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const restaurantId = req.headers.get('cookie')?.match(/restaurant_id=([^;]+)/)?.[1]

    if (restaurantId) {
      await prisma.restaurantSetting.delete({
        where: { restaurantId_key: { restaurantId, key: 'admin_session' } },
      }).catch(() => {})
    }

    const response = NextResponse.json({ success: true })
    response.cookies.delete('admin_session')
    response.cookies.delete('restaurant_id')
    return response
  } catch (error) {
    return NextResponse.json({ error: 'Logout failed' }, { status: 500 })
  }
}