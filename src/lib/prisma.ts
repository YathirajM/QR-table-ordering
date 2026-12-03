import { PrismaClient } from '@prisma/client'

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

function getPrisma(): PrismaClient {
  if (process.env.NODE_ENV === 'production') {
    return globalThis.prisma ?? (globalThis.prisma = new PrismaClient({ log: ['error', 'warn'] }))
  }
  return globalThis.prisma ?? (globalThis.prisma = new PrismaClient({ log: ['error', 'warn'] }))
}

export const prisma = getPrisma()
