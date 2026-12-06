import {
  TrendingUp,
  ShoppingBag,
  Clock,
  Utensils,
  Users,
  Star,
  DollarSign,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// Mock stats - in real app these would come from Supabase
const stats = {
  todayRevenue: 42850,
  totalOrders: 124,
  activeOrders: 8,
  tablesOccupied: 18,
  totalTables: 32,
  avgOrderValue: 345,
  pendingPayments: 5,
};

const recentOrders = [
  { id: 'ORD-2024-045', table: '12', items: 3, total: 1100, status: 'preparing' as const },
  { id: 'ORD-2024-044', table: '8', items: 2, total: 650, status: 'ready' as const },
  { id: 'ORD-2024-043', table: '15', items: 4, total: 1850, status: 'served' as const },
];

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-terracotta-800 mb-2">
          Welcome to your Dashboard
        </h1>
        <p className="text-slate-500">
          Real-time overview of your restaurant operations
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-500">Today Revenue</span>
              <DollarSign className="w-5 h-5 text-gold-500" />
            </div>
            <div className="text-2xl font-bold text-terracotta-800">₹ {stats.todayRevenue.toLocaleString()}</div>
            <div className="text-xs text-green-600 mt-1">+12% from yesterday</div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-500">Total Orders</span>
              <ShoppingBag className="w-5 h-5 text-gold-500" />
            </div>
            <div className="text-2xl font-bold text-terracotta-800">{stats.totalOrders}</div>
            <div className="text-xs text-slate-500 mt-1">8 active orders</div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-500">Tables Occupied</span>
              <Utensils className="w-5 h-5 text-gold-500" />
            </div>
            <div className="text-2xl font-bold text-terracotta-800">
              {stats.tablesOccupied}/{stats.totalTables}
            </div>
            <Badge className="bg-green-100 text-green-700 mt-1">18 Available</Badge>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-500">Pending Payments</span>
              <Clock className="w-5 h-5 text-gold-500" />
            </div>
            <div className="text-2xl font-bold text-terracotta-800">{stats.pendingPayments}</div>
            <Badge className="bg-amber-100 text-amber-700 mt-1">Needs attention</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Button className="h-24 btn-gold justify-start">
          <div className="text-left">
            <div className="text-sm font-medium">New Table</div>
            <div className="text-xs opacity-90">Generate QR code</div>
          </div>
        </Button>
        <Button variant="outline" className="h-24 justify-start border-gold-200">
          <div className="text-left">
            <div className="text-sm font-medium">Add Dish</div>
            <div className="text-xs text-slate-500">Update menu</div>
          </div>
        </Button>
        <Button variant="outline" className="h-24 justify-start border-gold-200">
          <div className="text-left">
            <div className="text-sm font-medium">Create Offer</div>
            <div className="text-xs text-slate-500">Run promotion</div>
          </div>
        </Button>
      </div>

      {/* Recent Orders */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-gold-50/50 rounded-lg">
                <div>
                  <div className="font-medium text-terracotta-800">{order.id}</div>
                  <div className="text-sm text-slate-500">Table {order.table} • {order.items} items</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-terracotta-800 mb-1">₹ {order.total}</div>
                  <Badge
                    className={order.status === 'preparing' ? 'bg-amber-100 text-amber-700' :
                              order.status === 'ready' ? 'bg-blue-100 text-blue-700' :
                              'bg-green-100 text-green-700'}
                  >
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}