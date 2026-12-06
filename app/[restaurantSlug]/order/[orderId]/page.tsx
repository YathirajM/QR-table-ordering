'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Star,
  CheckCircle,
  Clock,
  Utensils,
  HandHeart,
  ShoppingBag,
  RefreshCw,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';

const orderStatuses = [
  { id: 'placed', label: 'Order Placed', icon: Star, description: 'Your order has been received' },
  { id: 'acknowledged', label: 'Acknowledged', icon: CheckCircle, description: 'Kitchen is preparing' },
  { id: 'preparing', label: 'Preparing', icon: Clock, description: 'Chef is cooking' },
  { id: 'ready', label: 'Ready', icon: Utensils, description: 'Ready for serving' },
  { id: 'served', label: 'Served', icon: HandHeart, description: 'Enjoy your meal!' },
];

export default function OrderTrackingPage() {
  const [order, setOrder] = useState<any>(null);
  const [currentStatus, setCurrentStatus] = useState('placed');
  const [estimatedTime, setEstimatedTime] = useState(12);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate order data
    const mockOrder = {
      id: 'ORD-2024-045',
      table_number: 12,
      items: [
        { name: 'Truffle Risotto (Medium)', price: 420, qty: 2 },
        { name: 'Wagyu Beef Tenderloin', price: 680, qty: 1 },
      ],
      total: 1100,
    };

    setOrder(mockOrder);
    setCurrentStatus('ready');
    setLoading(false);

    // In real app, subscribe to order updates via Supabase
    // supabase.channel(`order-${orderId}`).on('postgres_changes', ...)
  }, []);

  const getProgressPercent = (statusId: string) => {
    const statusOrder = ['placed', 'acknowledged', 'preparing', 'ready', 'served'];
    const index = statusOrder.indexOf(statusId);
    return Math.round((index / (statusOrder.length - 1)) * 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 text-gold-500 animate-spin mx-auto mb-4" />
          <p className="text-terracotta-600">Loading your order...</p>
        </div>
      </div>
    );
  }

  const currentStatusIndex = orderStatuses.findIndex(s => s.id === currentStatus);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50">
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-xs border-b border-gold-200">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <Button variant="ghost" size="sm" className="mr-2">
              ← Menu
            </Button>
            <h1 className="text-lg font-bold text-terracotta-800">Order Tracking</h1>
          </div>
          <Badge className="bg-gold-500 text-white">#{order.id}</Badge>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Status Progress */}
        <div className="text-center mb-8">
          <div className="relative">
            <div className="w-24 h-24 gold-gradient rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-terracotta-800 mb-2">
              Order {currentStatus === 'served' ? 'Delivered!' : 'Preparing'}
            </h2>
            {currentStatus !== 'served' && (
              <p className="text-lg text-terracotta-600">
                Estimated in {currentStatus === 'ready' ? 'Ready!' : `${estimatedTime} min`}
              </p>
            )}
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="relative w-full bg-gold-100 rounded-full h-2.5">
              <div
                className="absolute left-0 top-0 h-full bg-gold-500 rounded-full transition-all duration-500"
                style={{ width: `${getProgressPercent(currentStatus)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-2">
              {orderStatuses.map((status, i) => (
                <span
                  key={status.id}
                  className={cn(
                    i <= currentStatusIndex && 'text-terracotta-700 font-medium'
                  )}
                >
                  {status.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Order Items */}
        <Card className="glass-card mb-6">
          <CardContent className="p-4">
            <h3 className="text-lg font-bold text-terracotta-800 mb-3">
              Your Order
            </h3>
            {order.items.map((item: any, i: number) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-gold-100 last:border-0">
                <div>
                  <div className="font-medium text-terracotta-700">{item.name}</div>
                  <div className="text-sm text-slate-500">Qty: {item.qty}</div>
                </div>
                <span className="font-medium">₹ {item.price * item.qty}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Order Details */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-sm text-slate-500">Table</div>
            <div className="font-bold text-terracotta-700">{order.table_number}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-slate-500">Order #</div>
            <div className="font-bold text-terracotta-700">{order.id}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-slate-500">Total</div>
            <div className="font-bold text-gold-600">₹ {order.total}</div>
          </div>
        </div>

        {/* Waiter Called */}
        {currentStatus === 'served' && (
          <div className="text-center">
            <Button className="btn-gold">
              Mark as Enjoyed
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}