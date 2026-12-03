import { NextRequest, NextResponse } from 'next/server'
import { RolePermissions, UserRole, checkPermission, getRoleFromSession } from '@/lib/roles'

// Middleware to check if the authenticated user has the required permission
export async function withPermissions(
  handler: (req: NextRequest, role: UserRole) => Promise<NextResponse>,
  requiredPermission: keyof RolePermissions
) {
  return async (req: NextRequest) => {
    try {
      const restaurantId = req.cookies.get('restaurant_id')?.value
      const sessionToken = req.cookies.get('admin_session')?.value

      if (!restaurantId || !sessionToken) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      const role = await getRoleFromSession(restaurantId, sessionToken)
      if (!role) {
        return NextResponse.json({ error: 'Invalid session' }, { status: 401 })
      }

      if (!checkPermission(role, requiredPermission)) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        )
      }

      return handler(req, role)
    } catch (error) {
      console.error('Permission check error:', error)
      return NextResponse.json({ error: 'Permission check failed' }, { status: 500 })
    }
  }
}
