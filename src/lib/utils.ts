import { PrismaClient } from '@prisma/client'

export async function generateOrderNumber(prisma: PrismaClient): Promise<number> {
  const today = new Date()
  const yy = String(today.getFullYear()).slice(-2)
  const mm = String(today.getMonth() + 1).padStart(2, '0')
  const dd = String(today.getDate()).padStart(2, '0')
  const datePrefix = `${yy}${mm}${dd}` // 6 digits, e.g. 261202

  const startOfDay = new Date(today.setHours(0, 0, 0, 0))
  const endOfDay = new Date(today.setHours(23, 59, 59, 999))

  const lastOrder = await prisma.order.findFirst({
    where: {
      createdAt: {
        gte: startOfDay,
        lt: endOfDay,
      },
    },
    orderBy: { orderNumber: 'desc' },
  })

  const lastSequence = lastOrder?.orderNumber ? lastOrder.orderNumber % 1000 : 0
  const sequence = lastSequence + 1

  // 6-digit date + 3-digit sequence = 9 digits max (e.g. 261202001)
  // Max 32-bit int is 2,147,483,647 so this fits safely
  return parseInt(`${datePrefix}${String(sequence).padStart(3, '0')}`)
}