'use client';

import { useState } from 'react';
import { History, Search, Filter, Calendar, Download, Eye, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const mockHistory = [
  { id: 'ORD-2024-045', table: 'Table 12', items: 'Truffle Risotto, Wagyu Beef, Caesar Salad', total: 1420, payment: 'UPI', status: 'Completed', time: 'Today, 12:30 PM' },
  { id: 'ORD-2024-044', table: 'Table 8', items: 'Butter Chicken, Garlic Naan (2)', total: 650, payment: 'Cash', status: 'Completed', time: 'Today, 12:25 PM' },
  { id: 'ORD-2024-043', table: 'Table 15', items: 'Paneer Tikka, Dal Makhani, Butter Roti (4)', total: 1850, payment: 'UPI', status: 'Completed', time: 'Today, 12:15 PM' },
  { id: 'ORD-2024-042', table: 'Table 5', items: 'Pasta Alfredo', total: 420, payment: 'UPI', status: 'Completed', time: 'Today, 11:50 AM' },
  { id: 'ORD-2024-041', table: 'Table 3', items: 'Lobster Bisque, Grilled Salmon, Tiramisu', total: 2400, payment: 'Card', status: 'Completed', time: 'Today, 11:30 AM' },
  { id: 'ORD-2024-040', table: 'Table 1', items: 'Margherita Pizza, Cold Brew', total: 850, payment: 'UPI', status: 'Completed', time: 'Yesterday, 9:45 PM' },
  { id: 'ORD-2024-039', table: 'Table 7', items: 'Mutton Rogan Josh, Pulao', total: 1120, payment: 'Card', status: 'Completed', time: 'Yesterday, 8:20 PM' },
];

export default function OrderHistoryPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredHistory = mockHistory.filter(order =>
    order.id.toLowerCase().includes(search.toLowerCase()) ||
    order.table.toLowerCase().includes(search.toLowerCase()) ||
    order.items.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800 dark:text-gold-300">Order History</h1>
          <p className="text-slate-500 dark:text-slate-400">Archived and completed dining orders with payment details</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-gold-200">
            <Calendar className="w-4 h-4 mr-2" />
            Date Range
          </Button>
          <Button className="btn-gold">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="flex items-center">
              <History className="w-5 h-5 mr-2 text-gold-500" />
              All Past Orders ({mockHistory.length})
            </CardTitle>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search orders, tables, items..."
                className="pl-9"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="pb-3 font-semibold">Order ID</th>
                  <th className="pb-3 font-semibold">Table</th>
                  <th className="pb-3 font-semibold">Items</th>
                  <th className="pb-3 font-semibold">Total Amount</th>
                  <th className="pb-3 font-semibold">Payment</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Time</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredHistory.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                    <td className="py-3 font-medium text-terracotta-800 dark:text-gold-200">{order.id}</td>
                    <td className="py-3 text-slate-700 dark:text-slate-300">{order.table}</td>
                    <td className="py-3 text-slate-600 dark:text-slate-400 max-w-xs truncate">{order.items}</td>
                    <td className="py-3 font-semibold text-terracotta-800 dark:text-gold-400">₹{order.total}</td>
                    <td className="py-3">
                      <Badge variant="outline" className="border-gold-200">{order.payment}</Badge>
                    </td>
                    <td className="py-3">
                      <span className="inline-flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 text-slate-500 text-xs">{order.time}</td>
                    <td className="py-3 text-right">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="w-4 h-4 text-slate-500" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
