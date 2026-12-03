import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    const searchParams = req.nextUrl.searchParams
    const tableToken = searchParams.get('tableToken')
    const restaurantSlug = searchParams.get('restaurantSlug')

    let targetRestaurantId = restaurantId

    // If no cookie but tableToken provided, verify token
    if (!targetRestaurantId && tableToken) {
      const qrToken = await prisma.qRToken.findFirst({
        where: { token: tableToken },
        include: { table: true },
      })
      if (qrToken) {
        targetRestaurantId = qrToken.restaurantId
      }
    }

    // If no cookie or token, try to identify by restaurant slug
    if (!targetRestaurantId && restaurantSlug) {
      const restaurant = await prisma.restaurant.findFirst({
        where: { slug: restaurantSlug },
      })
      if (restaurant) {
        targetRestaurantId = restaurant.id
      }
    }

    if (!targetRestaurantId) {
      return NextResponse.json({ error: 'Restaurant not identified' }, { status: 401 })
    }

    // Fetch restaurant with categories and products
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: targetRestaurantId },
      include: {
        categories: {
          where: { isActive: true },
          orderBy: { order: 'asc' },
          include: {
            products: {
              where: { isActive: true, isInStock: true },
              orderBy: { createdAt: 'desc' },
              include: {
                variants: { where: { isActive: true }, orderBy: { order: 'asc' } },
                addOns: { where: { isActive: true }, orderBy: { order: 'asc' } },
              },
            },
          },
        },
      },
    })

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 })
    }

    // Also get featured products across all categories
    const featuredProducts = await prisma.product.findMany({
      where: {
        restaurantId: targetRestaurantId,
        isActive: true,
        isInStock: true,
        isFeatured: true,
      },
      include: {
        variants: { where: { isActive: true }, orderBy: { order: 'asc' } },
        addOns: { where: { isActive: true }, orderBy: { order: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    })

    // Fetch ALL products to manually map to categories (since Prisma relation uses categoryId but schema has categoryIds array)
    const allProducts = await prisma.product.findMany({
      where: {
        restaurantId: targetRestaurantId,
        isActive: true,
        isInStock: true,
      },
      include: {
        variants: { where: { isActive: true }, orderBy: { order: 'asc' } },
        addOns: { where: { isActive: true }, orderBy: { order: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    })

    // Manually map products to categories based on categoryIds array
    const categoryMap: Record<string, any[]> = {}
    restaurant.categories.forEach((cat) => {
      categoryMap[cat.id] = []
    })
    allProducts.forEach((product: any) => {
      product.categoryIds?.forEach((catId: string) => {
        if (categoryMap[catId]) {
          categoryMap[catId].push(product)
        }
      })
    })

    // Replace empty product arrays with manually mapped ones
    const restaurantWithProducts = {
      ...restaurant,
      categories: restaurant.categories.map((cat: any) => ({
        ...cat,
        products: categoryMap[cat.id] || [],
      })),
    }

    return NextResponse.json({ restaurant: restaurantWithProducts, featuredProducts })
  } catch (error) {
    console.error('Menu fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch menu' }, { status: 500 })
  }
}