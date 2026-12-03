import './globals.css'
import { Toaster } from '@/components/ui/toaster'

export const metadata = {
  title: 'THE URBAN PLATE - Premium Dining Experience',
  description: 'Scan, Order, Enjoy - Premium Dining at THE URBAN PLATE',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}