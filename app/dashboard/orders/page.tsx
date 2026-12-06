'use client';

import { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Filter,
  XCircle,
  Eye,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

const orders = [
  { id: 'ORD-2024-045', table: '12', items: 3, total: 1100, status: 'preparing', payment: 'upi', time: '12:30 PM' },
  { id: 'ORD-2024-044', table: '8', items: 2, total: 650, status: 'ready', payment: 'cash', time: '12:25 PM' },
  { id: 'ORD-2024-043', table: '15', items: 4, total: 1850, status: 'served', payment: 'upi', time: '12:15 PM' },
  { id: 'ORD-2024-042', table: '5', items: 1, total: 420, status: 'completed', payment: 'upi', time: '11:50 AM' },
  { id: 'ORD-2024-041', table: '3', items: 5, total: 2400, status: 'completed', payment: 'card', time: '11:30 AM' },
];

const statusFilters = ['all', 'pending', 'acknowledged', 'preparing', 'ready', 'served', 'completed', 'cancelled'];

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = orders.filter(o =>
    (statusFilter === 'all' || o.status === statusFilter) &&
    (o.id.toLowerCase().includes(search.toLowerCase()) || o.table.includes(search))
  );

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Order Management</h1>
          <p className="text-slate-500">View, search and manage all orders</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search by order number or table..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setStatusFilter(e.target.value)}
          className="h-10 rounded-full border border-gold-200 bg-white px-4 text-sm text-terracotta-800"
        >
          {statusFilters.map(s => (
            <option key={s} value={s}>{s === 'all' ? 'All Statuses' : s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* Orders Table */}
      <Card className="glass-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gold-50/70 border-b border-gold-200">
                <tr className="text-sm text-terracotta-700">
                  <th className="px-4 py-3 text-left font-semibold">Order</th>
                  <th className="px-4 py-3 text-left font-semibold">Table</th>
                  <th className="px-4 py-3 text-left font-semibold">Items</th>
                  <th className="px-4 py-3 text-left font-semibold">Total</th>
                  <th className="px-4 py-3 text-left font-semibold">Payment</th>
                  <th className="px-4 py-3 text-left font-semibold">Status</th>
                  <th className="px-4 py-3 text-left font-semibold">Time</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr key={order.id} className="border-b border-gold-100 last:border-0 hover:bg-gold-50/50">
                    <td className="px-4 py-3 font-medium text-terracotta-800">{order.id}</td>
                    <td className="px-4 py-3 text-slate-600">{order.table}</td>
                    <td className="px-4 py-3 text-slate-600">{order.items}</td>
                    <td className="px-4 py-3 font-medium text-gold-600">₹ {order.total}</td>
                    <td className="px-4 py-3 text-slate-600 uppercase">{order.payment}</td>
                    <td className="px-4 py-3">
                      <Badge className={
                        order.status === 'preparing' ? 'bg-amber-100 text-amber-700' :
                        order.status === 'ready' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'served' ? 'bg-teal-100 text-teal-700' :
                        order.status === 'completed' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }>
                        {order.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-sm">{order.time}</td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {order.status !== 'completed' && order.status !== 'cancelled' && (
                        <Button variant="ghost" size="sm">
                          <XCircle className="w-4 h-4 text-red-500" />
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12">
                <ShoppingBag className="w-12 h-12 text-gold-300 mx-auto mb-3" />
                <p className="text-slate-500">No orders found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}