'use client';

import { useState } from 'react';
import { FileText, Download, Calendar, TrendingUp, DollarSign, Utensils, Users, BarChart2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ReportsPage() {
  const [period, setPeriod] = useState('weekly');

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800 dark:text-gold-300">Restaurant Reports</h1>
          <p className="text-slate-500 dark:text-slate-400">Comprehensive analytics, sales performance, and audit logs</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-gold-200">
            <Calendar className="w-4 h-4 mr-2" />
            Select Range
          </Button>
          <Button className="btn-gold">
            <Download className="w-4 h-4 mr-2" />
            Download PDF Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Gross Sales</CardTitle>
            <DollarSign className="w-5 h-5 text-gold-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-terracotta-800 dark:text-gold-400">₹3,42,850</div>
            <p className="text-xs text-emerald-600 mt-1 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-1" /> +18.4% vs last period
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Orders</CardTitle>
            <Utensils className="w-5 h-5 text-gold-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-terracotta-800 dark:text-gold-400">1,420</div>
            <p className="text-xs text-emerald-600 mt-1">Avg 120 orders/day</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Table Turnover</CardTitle>
            <Users className="w-5 h-5 text-gold-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-terracotta-800 dark:text-gold-400">4.2 / day</div>
            <p className="text-xs text-slate-500 mt-1">Peak at 8:30 PM</p>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Tax Collected</CardTitle>
            <BarChart2 className="w-5 h-5 text-gold-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-terracotta-800 dark:text-gold-400">₹17,142</div>
            <p className="text-xs text-slate-500 mt-1">GST @ 5% inclusive</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <FileText className="w-5 h-5 mr-2 text-gold-500" />
              Generated Reports
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <div>
                <div className="font-medium text-terracotta-800 dark:text-gold-200">Daily Sales Summary - Dec 6, 2026</div>
                <div className="text-xs text-slate-500">PDF • 1.2 MB • Generated today at 4:00 PM</div>
              </div>
              <Button size="sm" variant="outline" className="border-gold-200">
                <Download className="w-4 h-4 mr-1" /> Download
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <div>
                <div className="font-medium text-terracotta-800 dark:text-gold-200">Weekly Financial Audit - Nov 30 to Dec 6</div>
                <div className="text-xs text-slate-500">PDF • 3.4 MB • Generated Dec 6</div>
              </div>
              <Button size="sm" variant="outline" className="border-gold-200">
                <Download className="w-4 h-4 mr-1" /> Download
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <div>
                <div className="font-medium text-terracotta-800 dark:text-gold-200">Tax & GST Breakdown - November 2026</div>
                <div className="text-xs text-slate-500">CSV • 850 KB • Generated Dec 1</div>
              </div>
              <Button size="sm" variant="outline" className="border-gold-200">
                <Download className="w-4 h-4 mr-1" /> Download
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <TrendingUp className="w-5 h-5 mr-2 text-gold-500" />
              Bestseller Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-300">Truffle Risotto</span>
                <span className="font-semibold text-terracotta-800 dark:text-gold-400">₹65,520 (156 orders)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-gold-500 h-full rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-300">Wagyu Beef Tenderloin</span>
                <span className="font-semibold text-terracotta-800 dark:text-gold-400">₹66,640 (98 orders)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-gold-500 h-full rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-300">Butter Chicken</span>
                <span className="font-semibold text-terracotta-800 dark:text-gold-400">₹42,300 (120 orders)</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div className="bg-gold-500 h-full rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
