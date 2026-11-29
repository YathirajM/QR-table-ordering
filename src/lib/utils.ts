import { prisma } from '@/lib/prisma'

export async function generateOrderNumber(prisma: typeof prisma): Promise<number> {
  const today = new Date()
  const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '')

  const lastOrder = await prisma.order.findFirst({
    where: {
      createdAt: {
        gte: new Date(today.setHours(0, 0, 0, 0)),
        lt: new Date(today.setHours(23, 59, 59, 999)),
      },
    },
    orderBy: { orderNumber: 'desc' },
  })

  const lastOrderNumber = lastOrder?.orderNumber || 0
  const sequence = Math.floor(lastOrderNumber % 1000) + 1

  return parseInt(`${dateStr}${String(sequence).padStart(3, '0')}`)
}