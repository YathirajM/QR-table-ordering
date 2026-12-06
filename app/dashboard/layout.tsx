import { ReactNode } from 'react';
import {
  BarChart3,
  Users,
  Utensils,
  QrCode,
  Gift,
  Settings,
  History,
  MessageCircle,
  Banknote,
  FileText,
  LayoutDashboard,
  ShoppingBag,
  Clock,
} from 'lucide-react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'orders', label: 'Orders', icon: ShoppingBag, href: '/dashboard/orders' },
  { id: 'kds', label: 'Kitchen Display', icon: Clock, href: '/dashboard/kds' },
  { id: 'tables', label: 'Tables', icon: QrCode, href: '/dashboard/tables' },
  { id: 'menu', label: 'Menu', icon: Utensils, href: '/dashboard/menu' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, href: '/dashboard/analytics' },
  { id: 'offers', label: 'Offers', icon: Gift, href: '/dashboard/offers' },
  { id: 'staff', label: 'Staff', icon: Users, href: '/dashboard/staff' },
  { id: 'reports', label: 'Reports', icon: FileText, href: '/dashboard/reports' },
  { id: 'payments', label: 'Payments', icon: Banknote, href: '/dashboard/payments' },
  { id: 'history', label: 'Order History', icon: History, href: '/dashboard/history' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gold-200">
        <div className="flex-1 flex flex-col">
          <div className="flex items-center space-x-3 px-6 py-5 border-b border-gold-200">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-terracotta-800">LUXURY DINE</h1>
          </div>
          <nav className="flex-1 px-3 py-3 space-y-1">
            {sidebarItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="flex items-center px-3 py-2.5 text-sm font-medium rounded-lg text-slate-600 hover:bg-gold-50 hover:text-terracotta-800 transition-colors"
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </a>
            ))}
          </nav>
          <div className="p-4 border-t border-gold-200">
            <Button variant="outline" className="w-full justify-start">
              <MessageCircle className="w-5 h-5 mr-3" />
              Contact Support
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden">
        <nav className="bg-white border-b border-gold-200 px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-terracotta-800">Dashboard</h1>
        </nav>
      </div>

      {/* Main Content */}
      <div className="md:ml-64">
        <main className="min-h-screen bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  );
}