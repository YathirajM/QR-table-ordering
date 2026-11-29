import { PrismaClient } from '@prisma/client'

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

let prisma: PrismaClient | undefined

if (process.env.NODE_ENV === 'production') {
  prisma = globalThis.prisma
} else {
  prisma = new PrismaClient({
    log: ['error', 'warn'],
  })
}

if (!globalThis.prisma && process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma
}

export { prisma }