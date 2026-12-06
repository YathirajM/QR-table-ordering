'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle2, Star, ChefHat, Utensils, HandHeart, Clock } from 'lucide-react';

const steps = [
  { id: 'placed', label: 'Order Placed', desc: 'The kitchen has received your order', icon: Star },
  { id: 'acknowledged', label: 'Acknowledged', desc: 'A chef has taken your order', icon: CheckCircle2 },
  { id: 'preparing', label: 'Preparing', desc: 'Your food is being freshly prepared', icon: ChefHat },
  { id: 'ready', label: 'Ready', desc: 'Plated and ready to be served', icon: Utensils },
  { id: 'served', label: 'Served', desc: 'Enjoy your meal!', icon: HandHeart },
];

// Demo: advance automatically every 8 seconds so you can watch the live flow
export default function DemoTrackPage() {
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent(c => (c < steps.length - 1 ? c + 1 : c));
    }, 8000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const progress = (current / (steps.length - 1)) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50">
      <header className="sticky top-0 bg-white/95 backdrop-blur border-b border-gold-200">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/demo/menu" className="text-gold-600">←</Link>
          <h1 className="font-display font-bold text-terracotta-800">Order Tracking</h1>
          <span className="text-xs font-bold bg-gold-100 text-gold-700 px-3 py-1 rounded-full">ORD-2024-045</span>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-8">
        {/* Hero status */}
        <div className="text-center mb-8">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors ${
            current === steps.length - 1 ? 'bg-green-500' : 'gold-gradient'
          }`}>
            {React.createElement(steps[current].icon, { className: 'w-12 h-12 text-white' })}
          </div>
          <h2 className="text-2xl font-display font-bold text-terracotta-800">{steps[current].label}</h2>
          <p className="text-slate-500 mt-1">{steps[current].desc}</p>
          {current < steps.length - 1 && (
            <div className="inline-flex items-center mt-3 bg-gold-100 text-gold-700 text-sm px-4 py-1.5 rounded-full">
              <Clock className="w-4 h-4 mr-1.5" />
              Est. {mins}:{String(secs).padStart(2, '0')} remaining
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="h-2.5 bg-gold-100 rounded-full overflow-hidden">
            <div
              className="h-full gold-gradient rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {steps.map((step, i) => {
            const done = i < current;
            const active = i === current;
            return (
              <div key={step.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    done ? 'bg-green-500' : active ? 'gold-gradient ring-4 ring-gold-200' : 'bg-slate-200'
                  }`}>
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    ) : (
                      <step.icon className={`w-5 h-5 ${active ? 'text-white' : 'text-slate-400'}`} />
                    )}
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`w-0.5 flex-1 my-1 ${done ? 'bg-green-400' : 'bg-slate-200'}`} style={{ minHeight: 28 }} />
                  )}
                </div>
                <div className="pb-6">
                  <div className={`font-semibold ${done || active ? 'text-terracotta-800' : 'text-slate-400'}`}>
                    {step.label}
                  </div>
                  <div className={`text-sm ${done || active ? 'text-slate-500' : 'text-slate-300'}`}>
                    {step.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="glass-card p-4 mt-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Table</span>
            <span className="font-bold text-terracotta-800">12</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-slate-500">Items</span>
            <span className="font-bold text-terracotta-800">Butter Chicken ×1, Paneer Tikka ×2, Chai ×2</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-slate-500">Total</span>
            <span className="font-bold text-gold-600">₹1,314</span>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Demo: status advances automatically every 8 seconds. In production this updates live from the kitchen.
        </p>
      </div>
    </div>
  );
}