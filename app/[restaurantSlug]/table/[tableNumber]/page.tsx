'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { ShoppingCart, Star, Plus, Minus, Clock, Flame, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { dishes } from '@/lib/menu';

export default function CustomerMenuPage() {
  const params = useParams() as { restaurantSlug: string; tableNumber: string };
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showCart, setShowCart] = useState(false);

  const filtered = dishes.filter(d => category === 'All' || d.category === category);
  const categories = ['All', ...Array.from(new Set(dishes.map(d => d.category)))];

  const addToCart = (id: string) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id: string) => setCart(c => {
    const next = { ...c };
    if (next[id] > 1) next[id] -= 1; else delete next[id];
    return next;
  });

  const cartItems = Object.entries(cart).map(([id, qty]) => ({ dish: dishes.find(d => d.id === id)!, qty }));
  const subtotal = cartItems.reduce((s, i) => s + i.dish.price * i.qty, 0);
  const total = subtotal * 1.15; // Simple 15% tax/service
  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);

  return (
    <div className="min-h-screen bg-black text-white p-4 pb-28">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-display text-gold-400">Luxury Dine</h1>
        <p className="text-slate-400">Table {params.tableNumber}</p>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none mb-6">
        {categories.map(c => (
          <button key={c} onClick={() => setCategory(c)} className={`px-5 py-2 rounded-full text-sm font-bold ${category === c ? 'bg-gold-500 text-black' : 'bg-zinc-900 border border-zinc-700'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filtered.map(dish => {
          const qty = cart[dish.id] || 0;
          return (
            <div key={dish.id} className="bg-zinc-900 border border-zinc-800 p-3 rounded-2xl flex flex-col gap-2">
              <Image src={dish.image} alt={dish.name} width={400} height={400} className="rounded-xl object-cover h-32" />
              <h3 className="font-bold text-sm">{dish.name}</h3>
              <p className="text-gold-400 font-bold">₹{dish.price}</p>
              {qty === 0 ? (
                <button onClick={() => addToCart(dish.id)} className="w-full bg-gold-500 text-black font-bold py-2 rounded-lg">Add</button>
              ) : (
                <div className="flex justify-between items-center bg-black p-1 rounded-lg">
                  <button onClick={() => removeFromCart(dish.id)} className="px-3">-</button>
                  <span className="font-bold">{qty}</span>
                  <button onClick={() => addToCart(dish.id)} className="px-3">+</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {cartCount > 0 && (
        <button onClick={() => setShowCart(true)} className="fixed bottom-4 left-4 right-4 bg-gold-500 text-black font-bold py-4 rounded-full shadow-2xl flex justify-center items-center gap-2">
          View Order (₹{total.toFixed(0)}) <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
