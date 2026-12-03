import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const products = await prisma.product.findMany({
      where: { restaurantId },
      include: {
        variants: { where: { isActive: true }, orderBy: { order: 'asc' } },
        addOns: { where: { isActive: true }, orderBy: { order: 'asc' } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ products })
  } catch (error) {
    console.error('Products fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const {
      name, slug, description, ingredients, basePrice, image,
      prepTimeMinutes, isVeg, isBestseller, isFeatured, isActive, isInStock, categoryIds
    } = body

    const product = await prisma.product.create({
      data: {
        restaurantId,
        name,
        slug,
        description,
        ingredients,
        basePrice,
        image,
        prepTimeMinutes: prepTimeMinutes || 15,
        isVeg: isVeg !== false,
        isBestseller: isBestseller || false,
        isFeatured: isFeatured || false,
        isActive: isActive !== false,
        isInStock: isInStock !== false,
        categoryIds: categoryIds || [],
      },
    })

    return NextResponse.json({ product })
  } catch (error) {
    console.error('Product create error:', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}