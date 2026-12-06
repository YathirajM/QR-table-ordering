'use client';

import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Utensils,
  Users,
  Star,
  Download,
  Calendar,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Mock analytics - in real app, computed from Supabase
const dailySales = [
  { day: 'Mon', sales: 32000 },
  { day: 'Tue', sales: 28000 },
  { day: 'Wed', sales: 35000 },
  { day: 'Thu', sales: 41000 },
  { day: 'Fri', sales: 52000 },
  { day: 'Sat', sales: 61000 },
  { day: 'Sun', sales: 48000 },
];

const popularDishes = [
  { name: 'Truffle Risotto', orders: 156, revenue: 65520 },
  { name: 'Wagyu Beef Tenderloin', orders: 98, revenue: 66640 },
  { name: 'Caesar Salad', orders: 87, revenue: 24360 },
  { name: 'Tiramisu', orders: 76, revenue: 26600 },
];

const paymentBreakdown = [
  { method: 'UPI', count: 214, percent: 58 },
  { method: 'Cash', count: 92, percent: 25 },
  { method: 'Card', count: 62, percent: 17 },
];

const maxSales = Math.max(...dailySales.map(d => d.sales));

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Analytics & Reports</h1>
          <p className="text-slate-500">Sales performance and business insights</p>
        </div>
        <Button variant="outline" className="border-gold-200">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Period Selector */}
      <div className="flex space-x-2 mb-6">
        {(['daily', 'weekly', 'monthly'] as const).map(p => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${
              period === p ? 'btn-gold text-white' : 'bg-white border border-gold-200 text-gold-600'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Sales Chart */}
      <Card className="glass-card mb-6">
        <CardHeader>
          <CardTitle>Sales Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between h-48 gap-3">
            {dailySales.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full gold-gradient rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${(d.sales / maxSales) * 100}%` }}
                  title={`₹ ${d.sales.toLocaleString()}`}
                />
                <span className="text-xs text-slate-500 mt-2">{d.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Popular Dishes */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Utensils className="w-5 h-5 mr-2 text-gold-500" />
              Bestselling Dishes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {popularDishes.map((dish, i) => (
                <div key={dish.name} className="flex items-center justify-between p-3 bg-gold-50/50 rounded-lg">
                  <div className="flex items-center">
                    <span className="w-6 h-6 gold-gradient rounded-full text-white text-xs flex items-center justify-center mr-3">
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-medium text-terracotta-800">{dish.name}</div>
                      <div className="text-xs text-slate-500">{dish.orders} orders</div>
                    </div>
                  </div>
                  <span className="font-bold text-gold-600">₹ {dish.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Breakdown */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paymentBreakdown.map(p => (
                <div key={p.method}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-terracotta-700">{p.method}</span>
                    <span className="text-slate-500">{p.count} payments ({p.percent}%)</span>
                  </div>
                  <div className="h-2 bg-gold-100 rounded-full">
                    <div className="h-2 gold-gradient rounded-full" style={{ width: `${p.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}