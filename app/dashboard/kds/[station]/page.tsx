'use client';

import { useState } from 'react';
import {
  Utensils,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  ChevronDown,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';

// Mock KDS data - in real app this comes from real-time Supabase
const kdsData = {
  newOrders: [
    {
      id: 'ORD-2024-045',
      table: '12',
      items: [
        { name: 'Truffle Risotto (Medium)', variants: 'Extra truffle', addOns: 'Truffle oil' },
        { name: 'Wagyu Beef Tenderloin', variants: 'Medium', addOns: 'Herb butter' }
      ],
      timeAgo: '2 min',
    },
    {
      id: 'ORD-2024-044',
      table: '8',
      items: [{ name: 'Vegetable Biryani', variants: 'Large', addOns: '' }],
      timeAgo: '4 min',
    },
  ],
  acknowledged: [],
  preparing: [
    {
      id: 'ORD-2024-043',
      table: '15',
      items: [
        { name: 'Chicken Tikka Masala', variants: 'Regular', addOns: 'Extra cream' },
        { name: 'Garlic naan', variants: '', addOns: '' }
      ],
      timeAgo: '3 min',
      prepTimeRemaining: '5 min',
    },
  ],
  ready: [
    {
      id: 'ORD-2024-042',
      table: '5',
      items: [{ name: 'Caesar Salad', variants: '', addOns: '' }],
      timeAgo: '1 min',
    },
    {
      id: 'ORD-2024-041',
      table: '18',
      items: [{ name: 'Pasta Alfredo', variants: 'Light', addOns: '' }],
      timeAgo: '2 min',
    },
  ],
  served: [],
};

const statusColors: Record<string, string> = {
  new: 'bg-red-100 border-red-200',
  acknowledged: 'bg-teal-100 border-teal-200',
  preparing: 'bg-amber-100 border-amber-200',
  ready: 'bg-blue-100 border-blue-200',
  served: 'bg-green-100 border-green-200',
};

export default function KDSPage({ params }: { params: { station: string } }) {
  const [orders, setOrders] = useState(kdsData);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleStatusChange = (orderId: string, currentStatus: string, newStatus: string) => {
    // In real app, this updates Supabase
    console.log(`Order ${orderId}: ${currentStatus} -> ${newStatus}`);
  };

  const renderOrderCard = (order: any, status: string, index: number) => (
    <Card key={`${status}-${order.id}`} className={`glass-card mb-3 ${status === 'new' ? 'ring-2 ring-red-500' : ''}`}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center space-x-2">
            <Badge className={`status-badge ${statusColors[status]}`}>
              {status.toUpperCase()}
            </Badge>
            <span className="font-medium text-terracotta-700">#{order.id}</span>
            <span className="text-sm text-slate-500">Table {order.table}</span>
          </div>
          {status === 'new' && soundEnabled && (
            <AlertCircle className="w-4 h-4 text-red-500 animate-pulse" />
          )}
        </div>

        <div className="space-y-1 mb-3">
          {order.items.map((item: any, itemIndex: number) => (
            <div key={itemIndex} className="text-sm">
              <span className="text-terracotta-700">{item.name}</span>
              {item.variants && (
                <span className="text-slate-500"> ({item.variants})</span>
              )}
              {item.addOns && (
                <span className="text-xs text-slate-400"> + {item.addOns}</span>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>⏱ {order.timeAgo}</span>
          {order.prepTimeRemaining && (
            <span className="text-amber-600">Ready in {order.prepTimeRemaining}</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2 mt-3">
          {status === 'new' && (
            <Button
              size="sm"
              className="btn-gold flex-1"
              onClick={() => handleStatusChange(order.id, 'new', 'acknowledged')}
            >
              Take
            </Button>
          )}

          {status === 'acknowledged' && (
            <>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-gold-200 text-gold-600"
                onClick={() => handleStatusChange(order.id, 'acknowledged', 'preparing')}
              >
                Start
              </Button>
              <Button
                size="sm"
                className="btn-gold flex-1"
                onClick={() => handleStatusChange(order.id, 'acknowledged', 'ready')}
              >
                Ready
              </Button>
            </>
          )}

          {status === 'preparing' && (
            <Button
              size="sm"
              className="btn-gold flex-1"
              onClick={() => handleStatusChange(order.id, 'preparing', 'ready')}
            >
              Mark Ready
            </Button>
          )}

          {status === 'ready' && (
            <>
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-gold-200 text-gold-600"
                onClick={() => handleStatusChange(order.id, 'ready', 'served')}
              >
                Serve
              </Button>
              <Button
                size="sm"
                className="btn-gold flex-1"
                onClick={() => handleStatusChange(order.id, 'ready', 'served')}
              >
                Done
              </Button>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-terracotta-800">Kitchen Display</h1>
          <p className="text-slate-500">Station: {params.station}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            className="border-gold-200"
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
          </Button>
        </div>
      </div>

      {/* Status Columns */}
      <div className="grid grid-cols-5 gap-4">
        {/* NEW ORDERS */}
        <div className="col-span-1">
          <h2 className="text-sm font-bold text-slate-600 mb-2">NEW</h2>
          {orders.newOrders.map((order, i) => (
            renderOrderCard(order, 'new', i)
          ))}
        </div>

        {/* ACKNOWLEDGED */}
        <div className="col-span-1">
          <h2 className="text-sm font-bold text-slate-600 mb-2">ACKNOWLEDGED</h2>
          {orders.acknowledged.map((order, i) => (
            renderOrderCard(order, 'acknowledged', i)
          ))}
        </div>

        {/* PREPARING */}
        <div className="col-span-1">
          <h2 className="text-sm font-bold text-slate-600 mb-2">PREPARING</h2>
          {orders.preparing.map((order, i) => (
            renderOrderCard(order, 'preparing', i)
          ))}
        </div>

        {/* READY */}
        <div className="col-span-1">
          <h2 className="text-sm font-bold text-slate-600 mb-2">READY</h2>
          {orders.ready.map((order, i) => (
            renderOrderCard(order, 'ready', i)
          ))}
        </div>

        {/* SERVED */}
        <div className="col-span-1">
          <h2 className="text-sm font-bold text-slate-600 mb-2">SERVED</h2>
          {orders.served.map((order, i) => (
            renderOrderCard(order, 'served', i)
          ))}
          {orders.served.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-2" />
              <p>All orders served!</p>
            </div>
          )}
        </div>
      </div>

      {/* Delay Warning */}
      {orders.newOrders.length > 3 && (
        <div className="mt-6">
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2 text-amber-800">
                <AlertCircle className="w-5 h-5" />
                <span className="font-medium">High Order Volume</span>
              </div>
              <p className="text-sm text-amber-700 mt-1">
                {orders.newOrders.length} new orders waiting. Consider adding more kitchen staff.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}