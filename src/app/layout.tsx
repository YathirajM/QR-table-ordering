import './globals.css'
import { Toaster } from '@/components/ui/toaster'

export const metadata = {
  title: 'Urban Plate - Premium Dining Experience',
  description: 'Scan, Order, Enjoy - Premium Dining at Urban Plate',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}