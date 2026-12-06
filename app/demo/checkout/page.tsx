'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CreditCard, Receipt, MessageCircle, CheckCircle2, Star, Clock } from 'lucide-react';

const paymentOptions = [
  { id: 'upi', label: 'Pay Online (UPI)', sublabel: 'Instant & secure via payment gateway', icon: CreditCard },
  { id: 'counter', label: 'Pay at Counter', sublabel: 'Settle the bill before you leave', icon: Receipt },
  { id: 'waiter', label: 'Request Waiter', sublabel: 'Someone will bring the bill to your table', icon: MessageCircle },
];

export default function DemoCheckoutPage() {
  const [method, setMethod] = useState('upi');
  const [placed, setPlaced] = useState(false);
  const [orderId] = useState('ORD-2024-045');

  const items = [
    { name: 'Butter Chicken', qty: 1, price: 323 },
    { name: 'Paneer Tikka', qty: 2, price: 580 },
    { name: 'Masala Chai', qty: 2, price: 240 },
  ];
  const subtotal = 1143;
  const tax = 57;
  const service = 114;
  const total = 1314;

  if (placed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50 flex items-center justify-center p-4">
        <div className="glass-card max-w-md w-full p-8 text-center">
          <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-display font-bold text-terracotta-800 mb-2">Order Placed!</h1>
          <p className="text-slate-500 mb-1">The kitchen has received your order</p>
          <div className="inline-flex bg-gold-100 text-gold-700 font-bold px-5 py-2 rounded-full my-4">
            {orderId}
          </div>
          <div className="flex items-center justify-center text-sm text-slate-500 mb-6">
            <Clock className="w-4 h-4 mr-1" />
            Estimated preparation: 15 min
          </div>
          <Link href="/demo/track" className="block w-full btn-gold py-4 text-center text-lg font-bold text-white">
            Track Order Live
          </Link>
          <Link href="/demo/menu" className="block mt-3 text-sm text-gold-600 hover:underline">
            Back to menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50">
      <header className="sticky top-0 bg-white/95 backdrop-blur border-b border-gold-200">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center">
          <Link href="/demo/menu" className="text-gold-600 mr-3">←</Link>
          <h1 className="font-display font-bold text-terracotta-800">Checkout</h1>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-5">
        {/* Summary */}
        <div className="glass-card p-5">
          <h2 className="font-bold text-terracotta-800 mb-3">Order Summary</h2>
          {items.map(i => (
            <div key={i.name} className="flex justify-between py-1.5 text-sm">
              <span className="text-slate-600">{i.name} × {i.qty}</span>
              <span className="text-terracotta-700">₹{i.price}</span>
            </div>
          ))}
          <div className="mt-3 pt-3 border-t border-gold-100 space-y-1 text-sm">
            <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>₹{subtotal}</span></div>
            <div className="flex justify-between text-slate-500"><span>Tax (5%)</span><span>₹{tax}</span></div>
            <div className="flex justify-between text-slate-500"><span>Service (10%)</span><span>₹{service}</span></div>
            <div className="flex justify-between font-bold text-terracotta-800 text-base pt-1">
              <span>Total</span><span className="text-gold-600">₹{total}</span>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="glass-card p-5">
          <h2 className="font-bold text-terracotta-800 mb-3">Payment Method</h2>
          <div className="space-y-2">
            {paymentOptions.map(opt => (
              <label
                key={opt.id}
                className={`flex items-center p-3 border rounded-xl cursor-pointer transition ${
                  method === opt.id ? 'border-gold-400 bg-gold-50' : 'border-gold-200 hover:bg-gold-50/50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={method === opt.id}
                  onChange={() => setMethod(opt.id)}
                  className="mr-3 accent-yellow-500"
                />
                <opt.icon className="w-5 h-5 text-gold-500 mr-3" />
                <div>
                  <div className="font-medium text-terracotta-800 text-sm">{opt.label}</div>
                  <div className="text-xs text-slate-500">{opt.sublabel}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="bg-gold-100 rounded-full text-center py-3">
          <div className="text-xs text-gold-700">Estimated preparation time</div>
          <div className="text-lg font-bold text-gold-800">15 minutes</div>
        </div>

        <button
          onClick={() => setPlaced(true)}
          className="w-full btn-gold py-4 text-lg font-bold text-white"
        >
          Place Order — ₹{total}
        </button>
      </div>
    </div>
  );
}