import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { orderSchema } from '@/lib/validations'
import { generateOrderNumber } from '@/lib/utils'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const validated = orderSchema.safeParse(body)

    if (!validated.success) {
      return NextResponse.json({ error: 'Invalid order data' }, { status: 400 })
    }

    const { tableId, items, couponCode, customerName, specialNotes, paymentMethod } = validated.data

    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Restaurant not identified' }, { status: 401 })
    }

    const table = await prisma.table.findUnique({
      where: { id: tableId },
      include: { restaurant: true },
    })

    if (!table || table.restaurantId !== restaurantId) {
      return NextResponse.json({ error: 'Invalid table' }, { status: 403 })
    }

    let subtotal = 0
    const orderItems = []

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId, restaurantId },
        include: { variants: true, addOns: true },
      })

      if (!product || !product.isInStock || !product.isActive) {
        return NextResponse.json({ error: `Product not available: ${item.productId}` }, { status: 400 })
      }

      let price = product.basePrice

      for (const custom of (item.customizations || [])) {
        if (custom.variantId) {
          const variant = product.variants.find((v) => v.id === custom.variantId)
          if (variant) {
            price += variant.priceDelta
          }
        }
        if (custom.addOnId) {
          const addOn = product.addOns.find((a) => a.id === custom.addOnId)
          if (addOn) {
            price += addOn.price * (custom.price > 0 ? Math.ceil(custom.price / addOn.price) : 1)
          }
        }
      }

      subtotal += price * item.quantity
      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        price,
        customizations: item.customizations,
      })
    }

    let discount = 0
    const serviceCharge = subtotal * 0.08
    const taxAmount = subtotal * 0.18

    if (couponCode) {
      const coupon = await prisma.coupon.findFirst({
        where: {
          restaurantId,
          code: couponCode,
          isActive: true,
          validFrom: { lte: new Date() },
          validTo: { gte: new Date() },
        },
      })

      if (coupon) {
        if (coupon.type === 'PERCENTAGE') {
          const discountAmount = subtotal * (coupon.value / 100)
          if (discountAmount <= coupon.maxDiscount) {
            discount = discountAmount
          } else if (coupon.maxDiscount) {
            discount = coupon.maxDiscount
          }
        } else {
          discount = Math.min(coupon.value, subtotal)
        }
      }
    }

    const total = subtotal + taxAmount + serviceCharge - discount

    const orderNumber = await generateOrderNumber(prisma)

    const order = await prisma.order.create({
      data: {
        restaurantId,
        tableId,
        customerName,
        specialNotes,
        orderNumber,
        items: {
          create: orderItems.map((item, idx) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            customizations: {
              create: item.customizations?.map((c) => ({
                variantId: c.variantId,
                addOnId: c.addOnId,
                name: c.name,
                price: c.price,
              })) || [],
            },
          })),
        },
        subtotal,
        taxAmount,
        discount,
        serviceCharge,
        total,
        paymentMethod: paymentMethod || 'CASH',
        paymentStatus: 'PENDING',
      },
      include: {
        items: {
          include: {
            product: true,
            customizations: { include: { variant: true, addOn: true } },
          },
        },
      },
    })

    return NextResponse.json({ success: true, order })
  } catch (error) {
    console.error('Order error:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const restaurantId = req.cookies.get('restaurant_id')?.value
    if (!restaurantId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const orders = await prisma.order.findMany({
      where: { restaurantId },
      include: {
        items: { include: { product: true } },
        table: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ orders })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}