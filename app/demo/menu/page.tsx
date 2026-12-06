'use client';

import { useState } from 'react';
import { Star, Leaf, Clock, Plus, Minus, ShoppingCart, Flame } from 'lucide-react';
import Link from 'next/link';

type DemoDish = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  veg: boolean;
  bestseller?: boolean;
  discount?: number;
  prep: number;
  emoji: string;
};

const dishes: DemoDish[] = [
  { id: 'd1', name: 'Truffle Risotto', description: 'Arborio rice with black truffle, parmesan, and white truffle oil', price: 420, category: 'Mains', veg: true, bestseller: true, prep: 15, emoji: '🍚' },
  { id: 'd2', name: 'Wagyu Beef Tenderloin', description: 'Grilled wagyu with herb butter and seasonal vegetables', price: 680, category: 'Mains', veg: false, prep: 20, emoji: '🥩' },
  { id: 'd3', name: 'Butter Chicken', description: 'Classic tandoori chicken in a rich tomato cream gravy', price: 380, category: 'Mains', veg: false, bestseller: true, discount: 15, prep: 18, emoji: '🍗' },
  { id: 'd4', name: 'Paneer Tikka', description: 'Char-grilled cottage cheese with mint chutney', price: 290, category: 'Starters', veg: true, prep: 12, emoji: '🧀' },
  { id: 'd5', name: 'Caesar Salad', description: 'Crisp romaine, parmesan, and sourdough croutons', price: 280, category: 'Starters', veg: true, prep: 10, emoji: '🥗' },
  { id: 'd6', name: 'Lamb Seekh Kebab', description: 'Minced lamb skewers with saffron aioli', price: 420, category: 'Starters', veg: false, prep: 14, emoji: '🍢' },
  { id: 'd7', name: 'Tiramisu', description: 'Espresso-soaked ladyfingers with mascarpone cream', price: 350, category: 'Desserts', veg: true, prep: 5, emoji: '🍰' },
  { id: 'd8', name: 'Gulab Jamun (4 pc)', description: 'Warm milk dumplings in rose syrup', price: 180, category: 'Desserts', veg: true, bestseller: true, prep: 5, emoji: '🍮' },
  { id: 'd9', name: 'Virgin Mojito', description: 'Fresh mint, lime, and soda over crushed ice', price: 220, category: 'Beverages', veg: true, prep: 5, emoji: '🍹' },
  { id: 'd10', name: 'Masala Chai', description: 'Slow-brewed Assam tea with whole spices', price: 120, category: 'Beverages', veg: true, prep: 7, emoji: '☕' },
];

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Beverages'];

export default function DemoMenuPage() {
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showCart, setShowCart] = useState(false);

  const filtered = dishes.filter(d => category === 'All' || d.category === category);

  const addToCart = (id: string) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id: string) => {
    setCart(c => {
      const next = { ...c };
      if (next[id] > 1) next[id] -= 1;
      else delete next[id];
      return next;
    });
  };

  const cartItems = Object.entries(cart).map(([id, qty]) => ({
    dish: dishes.find(d => d.id === id)!,
    qty,
  }));
  const subtotal = cartItems.reduce((s, i) => s + i.dish.price * i.qty, 0);
  const tax = subtotal * 0.05;
  const service = subtotal * 0.10;
  const total = subtotal + tax + service;
  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gold-50 to-terracotta-50 pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gold-200">
        <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
              <UtensilsIcon />
            </div>
            <div>
              <h1 className="font-display font-bold text-terracotta-800">Luxury Dine</h1>
              <p className="text-xs text-slate-500">Table 12 • Demo Menu</p>
            </div>
          </div>
          <Link href="/" className="text-sm text-gold-600 hover:underline">Exit Demo</Link>
        </div>
      </header>

      {/* Categories */}
      <div className="max-w-3xl mx-auto px-4 py-3">
        <div className="flex space-x-2 overflow-x-auto pb-1">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                category === c ? 'btn-gold text-white' : 'bg-white border border-gold-200 text-gold-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Dishes */}
      <div className="max-w-3xl mx-auto px-4 space-y-4">
        {filtered.map(dish => {
          const qty = cart[dish.id] || 0;
          const discounted = dish.discount ? dish.price * (1 - dish.discount / 100) : dish.price;
          return (
            <div key={dish.id} className="glass-card p-4 flex gap-4">
              <div className="w-20 h-20 gold-gradient rounded-xl flex items-center justify-center text-4xl shrink-0">
                {dish.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`w-4 h-4 rounded-sm border flex items-center justify-center text-[10px] ${
                        dish.veg ? 'border-green-600 text-green-600' : 'border-red-600 text-red-600'
                      }`}
                    >
                      ●
                    </span>
                    <h3 className="font-display font-bold text-terracotta-800">{dish.name}</h3>
                  </div>
                  <div className="text-right shrink-0">
                    {dish.discount && (
                      <div className="text-xs text-slate-400 line-through">₹{dish.price}</div>
                    )}
                    <div className="font-bold text-gold-600">₹{discounted}</div>
                  </div>
                </div>
                <p className="text-sm text-slate-500 mt-1 line-clamp-2">{dish.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    {dish.bestseller && (
                      <span className="inline-flex items-center bg-gold-100 text-gold-700 text-xs px-2 py-0.5 rounded-full">
                        <Star className="w-3 h-3 mr-1" />Bestseller
                      </span>
                    )}
                    {dish.discount && (
                      <span className="inline-flex items-center bg-red-50 text-red-600 text-xs px-2 py-0.5 rounded-full">
                        <Flame className="w-3 h-3 mr-1" />{dish.discount}% OFF
                      </span>
                    )}
                    <span className="inline-flex items-center text-slate-400 text-xs">
                      <Clock className="w-3 h-3 mr-1" />{dish.prep} min
                    </span>
                  </div>
                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(dish.id)}
                      className="btn-gold px-4 py-1.5 text-sm text-white flex items-center"
                    >
                      <Plus className="w-4 h-4 mr-1" />Add
                    </button>
                  ) : (
                    <div className="flex items-center border-2 border-gold-300 rounded-full">
                      <button onClick={() => removeFromCart(dish.id)} className="px-3 py-1 text-gold-600">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-terracotta-800">{qty}</span>
                      <button onClick={() => addToCart(dish.id)} className="px-3 py-1 text-gold-600">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-white border-t border-gold-200 p-4 shadow-2xl">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div className="flex items-center">
              <div className="relative mr-3">
                <ShoppingCart className="w-6 h-6 text-gold-500" />
                <span className="absolute -top-2 -right-2 w-5 h-5 gold-gradient rounded-full text-white text-xs flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              </div>
              <div>
                <div className="font-bold text-terracotta-800">₹{total.toFixed(0)}</div>
                <div className="text-xs text-slate-500">incl. tax & service</div>
              </div>
            </div>
            <button
              onClick={() => setShowCart(true)}
              className="btn-gold px-8 py-3 text-white font-bold"
            >
              View Cart
            </button>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCart(false)} />
          <div className="relative bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md p-6 max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-display font-bold text-terracotta-800 mb-4">Your Order</h2>
            {cartItems.map(({ dish, qty }) => (
              <div key={dish.id} className="flex justify-between items-center py-2 border-b border-gold-100">
                <div>
                  <div className="font-medium text-terracotta-700">{dish.name}</div>
                  <div className="text-sm text-slate-500">× {qty}</div>
                </div>
                <span className="font-medium">₹{dish.price * qty}</span>
              </div>
            ))}
            <div className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex justify-between text-slate-600"><span>Tax (5%)</span><span>₹{tax.toFixed(0)}</span></div>
              <div className="flex justify-between text-slate-600"><span>Service (10%)</span><span>₹{service.toFixed(0)}</span></div>
              <div className="flex justify-between text-lg font-bold text-terracotta-800 border-t border-gold-200 pt-2">
                <span>Total</span><span className="text-gold-600">₹{total.toFixed(0)}</span>
              </div>
            </div>
            <Link
              href="/demo/checkout"
              className="mt-5 block w-full btn-gold py-4 text-center text-lg font-bold text-white"
            >
              Proceed to Checkout
            </Link>
            <button onClick={() => setShowCart(false)} className="mt-2 w-full py-2 text-sm text-slate-500">
              Keep browsing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function UtensilsIcon() {
  return <span className="text-xl">🍽️</span>;
}