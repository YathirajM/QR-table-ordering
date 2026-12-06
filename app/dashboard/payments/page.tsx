'use client';

import { useState } from 'react';
import { Banknote, CreditCard, ArrowUpRight, ArrowDownLeft, ShieldCheck, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const mockTransactions = [
  { id: 'TXN-98214', order: 'ORD-2024-045', method: 'Razorpay UPI', amount: 1420, status: 'Success', time: 'Today, 12:32 PM', ref: 'pay_rzp_01' },
  { id: 'TXN-98213', order: 'ORD-2024-044', method: 'Cash', amount: 650, status: 'Success', time: 'Today, 12:28 PM', ref: 'cash_02' },
  { id: 'TXN-98212', order: 'ORD-2024-043', method: 'Razorpay UPI', amount: 1850, status: 'Success', time: 'Today, 12:18 PM', ref: 'pay_rzp_03' },
  { id: 'TXN-98211', order: 'ORD-2024-042', method: 'Razorpay Card', amount: 420, status: 'Success', time: 'Today, 11:52 AM', ref: 'pay_rzp_04' },
  { id: 'TXN-98210', order: 'ORD-2024-041', method: 'Razorpay Card', amount: 2400, status: 'Success', time: 'Today, 11:35 AM', ref: 'pay_rzp_05' },
];

export default function PaymentsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockTransactions.filter(t =>
    t.id.toLowerCase().includes(search.toLowerCase()) ||
    t.order.toLowerCase().includes(search.toLowerCase()) ||
    t.method.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800 dark:text-gold-300">Payments & Gateway</h1>
          <p className="text-slate-500 dark:text-slate-400">Razorpay integration status, settlement reports, and transaction logs</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 px-3 py-1.5 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Razorpay Live / Test Active
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Today's Collections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-terracotta-800 dark:text-gold-400">₹42,850</div>
            <p className="text-xs text-emerald-600 mt-1 flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> +12% from yesterday
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">UPI / QR Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-terracotta-800 dark:text-gold-400">₹24,850</div>
            <p className="text-xs text-slate-500 mt-1">58% of total volume</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Card & Cash</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-terracotta-800 dark:text-gold-400">₹18,000</div>
            <p className="text-xs text-slate-500 mt-1">42% of total volume</p>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="flex items-center">
              <Banknote className="w-5 h-5 mr-2 text-gold-500" />
              Recent Transactions ({mockTransactions.length})
            </CardTitle>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search transactions..."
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
                  <th className="pb-3 font-semibold">Transaction ID</th>
                  <th className="pb-3 font-semibold">Order ID</th>
                  <th className="pb-3 font-semibold">Method</th>
                  <th className="pb-3 font-semibold">Amount</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Gateway Ref</th>
                  <th className="pb-3 font-semibold text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50">
                    <td className="py-3 font-medium text-terracotta-800 dark:text-gold-200">{txn.id}</td>
                    <td className="py-3 text-slate-700 dark:text-slate-300">{txn.order}</td>
                    <td className="py-3 font-medium text-slate-800 dark:text-slate-200">{txn.method}</td>
                    <td className="py-3 font-bold text-terracotta-800 dark:text-gold-400">₹{txn.amount}</td>
                    <td className="py-3">
                      <span className="inline-flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">
                        {txn.status}
                      </span>
                    </td>
                    <td className="py-3 text-xs font-mono text-slate-500">{txn.ref}</td>
                    <td className="py-3 text-right text-slate-500 text-xs">{txn.time}</td>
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
