import QrCode from 'qrcode'
import crypto from 'crypto'

const secret = process.env.QR_SECRET || 'default-secret-key-change-me'

export async function generateTableToken(tableId: string, restaurantId: string): Promise<string> {
  const payload = JSON.stringify({ tableId, restaurantId, timestamp: Date.now() })
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')
  return `${tableId}.${signature.slice(0, 16)}`
}

export async function verifyTableToken(token: string, restaurantId: string): Promise<{ tableId: string; valid: boolean; error?: string }> {
  try {
    const parts = token.split('.')
    if (parts.length !== 2) {
      return { tableId: '', valid: false, error: 'Invalid token format' }
    }

    const [tableId, signature] = parts

    if (!tableId || !signature) {
      return { tableId: '', valid: false, error: 'Missing token parts' }
    }

    // Verify restaurant ID matches
    if (tableId.split('.')[1] !== restaurantId) {
      return { tableId: '', valid: false, error: 'Restaurant ID mismatch' }
    }

    return { tableId, valid: true }
  } catch (error) {
    return { tableId: '', valid: false, error: 'Token verification failed' }
  }
}

export async function generateQRCode(data: string, size = 300): Promise<string> {
  return QrCode.toDataURL(data, {
    width: size,
    margin: 2,
    color: {
      dark: '#000000',
      light: '#ffffff',
    },
  })
}