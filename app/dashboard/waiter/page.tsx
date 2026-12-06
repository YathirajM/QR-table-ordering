'use client';

import { useState } from 'react';
import {
  Utensils,
  Clock,
  CheckCircle,
  AlertCircle,
  QrCode,
  CreditCard,
  Phone,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Mock Tables data
const tables = [
  { number: 1, capacity: 4, status: 'occupied', currentOrder: 'ORD-2024-045' },
  { number: 2, capacity: 2, status: 'available' },
  { number: 3, capacity: 6, status: 'waiting' },
  { number: 4, capacity: 4, status: 'occupied', currentOrder: 'ORD-2024-043' },
  { number: 5, capacity: 2, status: 'available' },
  { number: 6, capacity: 4, status: 'preparing', currentOrder: 'ORD-2024-041' },
  { number: 7, capacity: 3, status: 'available' },
  { number: 8, capacity: 4, status: 'occupied', currentOrder: 'ORD-2024-039' },
];

// Mock Orders ready for serving
const readyOrders = [
  { id: 'ORD-2024-044', table: 8, items: ['Truffle Risotto'], total: 420 },
  { id: 'ORD-2024-042', table: 5, items: ['Pasta Alfredo'], total: 650 },
];

// Mock Payments
const pendingPayments = [
  { id: 'PAY-001', table: 12, amount: 1100, method: 'upi' },
  { id: 'PAY-002', table: 8, amount: 420, method: 'cash' },
];

export default function WaiterDashboard() {
  const [activeTab, setActiveTab] = useState('tables');

  const statusColors: Record<string, string> = {
    available: 'bg-green-100 border-green-200 text-green-700',
    occupied: 'bg-red-100 border-red-200 text-red-700',
    waiting: 'bg-amber-100 border-amber-200 text-amber-700',
    preparing: 'bg-blue-100 border-blue-200 text-blue-700',
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-terracotta-800">Waiter Dashboard</h1>
        <p className="text-slate-500">Staff Portal</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <Utensils className="w-6 h-6 text-gold-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-terracotta-800">{tables.filter(t => t.status === 'occupied').length}</div>
            <span className="text-xs text-slate-500">Occupied</span>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <Clock className="w-6 h-6 text-amber-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-terracotta-800">{tables.filter(t => t.status === 'waiting').length}</div>
            <span className="text-xs text-slate-500">Waiting</span>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4 text-center">
            <AlertCircle className="w-6 h-6 text-red-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-terracotta-800">{readyOrders.length}</div>
            <span className="text-xs text-slate-500">Ready to Serve</span>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="tables">Tables</TabsTrigger>
          <TabsTrigger value="orders">Orders Ready</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
        </TabsList>

        {/* Tables Tab */}
        <TabsContent value="tables">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tables.map((table) => (
              <Card key={table.number} className={`glass-card cursor-pointer transition hover:shadow-lg ${table.status === 'occupied' || table.status === 'preparing' ? 'ring-2' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <div className="text-xl font-bold text-terracotta-800">Table {table.number}</div>
                    <Badge className={statusColors[table.status]}>
                      {table.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-slate-500 mb-3">
                    Capacity: {table.capacity}
                  </div>
                  {table.currentOrder && (
                    <div className="text-xs text-slate-400 mb-3">
                      Order: #{table.currentOrder}
                    </div>
                  )}
                  <Button size="sm" className="w-full btn-gold">
                    {table.status === 'available' ? 'Call Waiter' : 'View Order'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Orders Ready Tab */}
        <TabsContent value="orders">
          <div className="space-y-3">
            {readyOrders.map((order) => (
              <Card key={order.id} className="glass-card">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <span className="font-medium text-terracotta-700">Order #{order.id}</span>
                      <span className="text-sm text-slate-500"> • Table {order.table}</span>
                    </div>
                    <span className="font-bold text-terracotta-800">₹ {order.total}</span>
                  </div>
                  <div className="text-sm text-slate-600 mb-3">
                    {order.items.join(', ')}
                  </div>
                  <Button className="w-full btn-gold">
                    Mark as Served
                  </Button>
                </CardContent>
              </Card>
            ))}
            {readyOrders.length === 0 && (
              <div className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-slate-500">No orders ready</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments">
          <div className="space-y-3">
            {pendingPayments.map((payment) => (
              <Card key={payment.id} className="glass-card">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium text-terracotta-800">Table {payment.table}</div>
                      <div className="text-sm text-slate-500">Amount: ₹ {payment.amount}</div>
                      <div className="text-xs text-slate-400">Method: {payment.method === 'upi' ? 'UPI' : 'Cash'}</div>
                    </div>
                    <Button size="sm" className="btn-gold">
                      Mark Paid
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {pendingPayments.length === 0 && (
              <div className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-slate-500">All payments settled</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}