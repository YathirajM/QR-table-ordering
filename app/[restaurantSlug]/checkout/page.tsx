'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Star,
  Clock,
  CreditCard,
  Download,
  Receipt,
  User,
  MessageCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const paymentOptions = [
  { id: 'upi', label: 'Pay Online', sublabel: 'UPI, Cards, Net Banking', icon: CreditCard },
  { id: 'cash', label: 'Pay at Counter', sublabel: 'Pay when you collect', icon: Receipt },
  { id: 'waiter', label: 'Request Waiter for Payment', sublabel: 'Someone will bring the bill', icon: MessageCircle },
];

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [loading, setLoading] = useState(false);

  const cartItems = [
    { name: 'Truffle Risotto (Medium)', price: 420, qty: 2 },
    { name: 'Wagyu Beef Tenderloin', price: 680, qty: 1 },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.05;
  const serviceCharge = subtotal * 0.10;
  const total = subtotal + tax + serviceCharge;

  const handleOrder = async () => {
    setLoading(true);
    // Order creation logic would go here
    console.log('Order placed:', { paymentMethod, specialInstructions });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50">
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-xs border-b border-gold-200">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center">
          <Button variant="ghost" size="sm" className="mr-2">
            ← Back
          </Button>
          <h1 className="text-lg font-bold text-terracotta-800">Checkout</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Order Summary */}
        <Card className="glass-card mb-6">
          <CardContent className="p-4">
            <h2 className="text-xl font-bold text-terracotta-800 mb-4">
              Order Summary
            </h2>
            {cartItems.map((item, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-gold-100">
                <div>
                  <div className="font-medium text-terracotta-700">{item.name}</div>
                  <div className="text-sm text-slate-500">Qty: {item.qty}</div>
                </div>
                <span className="font-medium">₹ {item.price * item.qty}</span>
              </div>
            ))}
            <div className="mt-4 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal</span>
                <span className="text-terracotta-700">₹ {subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Tax (5%)</span>
                <span className="text-terracotta-700">₹ {tax.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Service Charge (10%)</span>
                <span className="text-terracotta-700">₹ {serviceCharge.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold pt-2 border-t border-gold-200">
                <span>Total</span>
                <span className="text-gold-600">₹ {total}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card className="glass-card mb-6">
          <CardContent className="p-4">
            <h2 className="text-xl font-bold text-terracotta-800 mb-4">
              Payment Method
            </h2>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              {paymentOptions.map((option) => (
                <label
                  key={option.id}
                  className="flex items-center p-3 border border-gold-200 rounded-lg cursor-pointer mb-2 hover:bg-gold-50 transition"
                >
                  <RadioGroupItem value={option.id} className="mr-3" />
                  <div className="flex-1">
                    <div className="font-medium text-terracotta-800 flex items-center">
                      <option.icon className="w-4 h-4 mr-2" />
                      {option.label}
                    </div>
                    <div className="text-sm text-slate-500">{option.sublabel}</div>
                  </div>
                </label>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Special Instructions */}
        <Card className="glass-card mb-6">
          <CardContent className="p-4">
            <Label htmlFor="instructions" className="text-terracotta-800 mb-2">
              Special Instructions (Optional)
            </Label>
            <Textarea
              id="instructions"
              placeholder="e.g., No nuts, Well done, etc."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="border-gold-200 focus:border-gold-500"
              rows={3}
            />
          </CardContent>
        </Card>

        {/* Estimate Time */}
        <div className="bg-gold-100 p-3 rounded-full text-center mb-6">
          <div className="text-sm text-gold-700">Estimated Preparation Time</div>
          <div className="text-xl font-bold text-gold-800">12 minutes</div>
        </div>

        {/* Place Order Button */}
        <button
          onClick={handleOrder}
          disabled={loading}
          className="w-full btn-gold py-4 rounded-full text-lg font-bold text-white"
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
}