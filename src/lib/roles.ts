export type UserRole = 'owner' | 'admin' | 'kitchen' | 'service'

export interface RolePermissions {
  canManageMenu: boolean
  canManageTables: boolean
  canViewAnalytics: boolean
  canManageStaff: boolean
  canViewOrders: boolean
  canUpdateOrderStatus: boolean
  canViewCustomers: boolean
  canManageSettings: boolean
}

// Role definitions - owner has all permissions
export const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  owner: {
    canManageMenu: true,
    canManageTables: true,
    canViewAnalytics: true,
    canManageStaff: true,
    canViewOrders: true,
    canUpdateOrderStatus: true,
    canViewCustomers: true,
    canManageSettings: true,
  },
  admin: {
    canManageMenu: true,
    canManageTables: true,
    canViewAnalytics: true,
    canManageStaff: false,
    canViewOrders: true,
    canUpdateOrderStatus: true,
    canViewCustomers: false,
    canManageSettings: true,
  },
  kitchen: {
    canManageMenu: false,
    canManageTables: false,
    canViewAnalytics: false,
    canManageStaff: false,
    canViewOrders: true,
    canUpdateOrderStatus: true,
    canViewCustomers: false,
    canManageSettings: false,
  },
  service: {
    canManageMenu: false,
    canManageTables: false,
    canViewAnalytics: false,
    canManageStaff: false,
    canViewOrders: false,
    canUpdateOrderStatus: false,
    canViewCustomers: false,
    canManageSettings: false,
  },
}

// Extract role from admin session
export async function getRoleFromSession(restaurantId: string, sessionToken: string): Promise<UserRole | null> {
  try {
    const { prisma } = await import('@/lib/prisma')
    const setting = await prisma.restaurantSetting.findUnique({
      where: { restaurantId_key: { restaurantId, key: 'admin_session' } },
    })

    if (!setting) return null

    const session = JSON.parse(setting.value)
    if (session.token !== sessionToken || new Date(session.expiresAt) < new Date()) {
      return null
    }

    // In a real implementation, this would decode the token or check roles
    // For now, return owner as default for demo
    return 'owner'
  } catch {
    return null
  }
}

export function checkPermission(role: UserRole, permission: keyof RolePermissions): boolean {
  const perms = ROLE_PERMISSIONS[role]
  if (!perms) return false
  return perms[permission] === true
}
