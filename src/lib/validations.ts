import { z } from 'zod'

export const orderItemSchema = z.object({
  productId: z.string().cuid(),
  quantity: z.number().min(1).max(10),
  customizations: z.array(z.object({
    variantId: z.string().cuid().optional(),
    addOnId: z.string().cuid().optional(),
    name: z.string(),
    price: z.number().min(0),
  })).optional(),
})

export const orderSchema = z.object({
  tableId: z.string().cuid(),
  customerName: z.string().min(1),
  specialNotes: z.string().optional(),
  items: z.array(orderItemSchema).min(1),
  couponCode: z.string().optional(),
  paymentMethod: z.enum(['CASH', 'UPI', 'CARD']).optional(),
})

export const qrTokenSchema = z.object({
  token: z.string().uuid(),
})