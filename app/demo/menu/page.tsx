'use client';

import { useState } from 'react';
import { Star, Leaf, Clock, Plus, Minus, ShoppingCart, Flame, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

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
  image: string;
};

const dishes: DemoDish[] = [
  { id: 'd1', name: 'Truffle Risotto', description: 'Arborio rice with black truffle, parmesan, and white truffle oil', price: 420, category: 'Mains', veg: true, bestseller: true, prep: 15, image: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80' },
  { id: 'd2', name: 'Wagyu Beef Tenderloin', description: 'Grilled wagyu with herb butter and seasonal vegetables', price: 680, category: 'Mains', veg: false, prep: 20, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80' },
  { id: 'd3', name: 'Butter Chicken', description: 'Classic tandoori chicken in a rich tomato cream gravy', price: 380, category: 'Mains', veg: false, bestseller: true, discount: 15, prep: 18, image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80' },
  { id: 'd4', name: 'Paneer Tikka', description: 'Char-grilled cottage cheese with mint chutney', price: 290, category: 'Starters', veg: true, prep: 12, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80' },
  { id: 'd5', name: 'Caesar Salad', description: 'Crisp romaine, parmesan, and sourdough croutons', price: 280, category: 'Starters', veg: true, prep: 10, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80' },
  { id: 'd6', name: 'Lamb Seekh Kebab', description: 'Minced lamb skewers with saffron aioli', price: 420, category: 'Starters', veg: false, prep: 14, image: 'https://images.unsplash.com/photo-1599487488170-d331902095b5?auto=format&fit=crop&w=800&q=80' },
  { id: 'd7', name: 'Tiramisu', description: 'Espresso-soaked ladyfingers with mascarpone cream', price: 350, category: 'Desserts', veg: true, prep: 5, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80' },
  { id: 'd8', name: 'Gulab Jamun (4 pc)', description: 'Warm milk dumplings in rose syrup', price: 180, category: 'Desserts', veg: true, bestseller: true, prep: 5, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80' },
  { id: 'd9', name: 'Virgin Mojito', description: 'Fresh mint, lime, and soda over crushed ice', price: 220, category: 'Beverages', veg: true, prep: 5, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80' },
  { id: 'd10', name: 'Masala Chai', description: 'Slow-brewed Assam tea with whole spices', price: 120, category: 'Beverages', veg: true, prep: 7, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80' },
  { id: 'd11', name: 'Lobster Bisque', description: 'Rich and creamy lobster soup with fresh herbs', price: 520, category: 'Starters', veg: false, prep: 15, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80' },
  { id: 'd12', name: 'Margherita Pizza', description: 'San Marzano tomatoes, fresh mozzarella, and basil', price: 450, category: 'Mains', veg: true, bestseller: true, prep: 15, image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80' },
  { id: 'd13', name: 'Grilled Salmon', description: 'Atlantic salmon with lemon butter sauce and asparagus', price: 750, category: 'Mains', veg: false, prep: 22, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80' },
  { id: 'd14', name: 'Chocolate Lava Cake', description: 'Molten chocolate cake with vanilla bean ice cream', price: 380, category: 'Desserts', veg: true, prep: 10, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80' },
  { id: 'd15', name: 'Saffron Panna Cotta', description: 'Italian cream dessert infused with Kashmiri saffron', price: 340, category: 'Desserts', veg: true, prep: 8, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80' },
];

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Beverages'];

export default function DemoMenuPage() {
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showCart, setShowCart] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filtered = dishes.filter(d => category === 'All' || d.category === category);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const addToCart = (id: string, name: string) => {
    setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
    showToast(`Added ${name} to cart`);
  };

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
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 bg-gold-500 text-slate-950 font-medium px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-5 h-5" />
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center text-slate-950 font-bold">
              LD
            </div>
            <div>
              <h1 className="font-display font-bold text-lg text-gold-300">Luxury Dine</h1>
              <p className="text-xs text-slate-400">Table 12 • Mobile QR Menu</p>
            </div>
          </div>
          <Link href="/" className="text-sm font-medium text-gold-400 hover:text-gold-300 transition">Exit Demo</Link>
        </div>
      </header>

      {/* Categories */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shadow-md ${
                category === c ? 'btn-gold text-slate-950 font-bold' : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-gold-500/50'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Dishes Grid (Mobile-First Optimized) */}
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(dish => {
          const qty = cart[dish.id] || 0;
          const discounted = dish.discount ? Math.round(dish.price * (1 - dish.discount / 100)) : dish.price;
          return (
            <div key={dish.id} className="glass-card overflow-hidden flex flex-col justify-between border border-slate-800 bg-slate-900/90 rounded-2xl shadow-xl">
              <div className="relative h-48 w-full">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span
                    className={`w-5 h-5 rounded-full bg-white/90 flex items-center justify-center text-[10px] font-bold ${
                      dish.veg ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    ●
                  </span>
                  {dish.bestseller && (
                    <span className="inline-flex items-center bg-gold-500 text-slate-950 text-xs font-bold px-2.5 py-0.5 rounded-full shadow">
                      <Star className="w-3 h-3 mr-1 fill-slate-950" /> Bestseller
                    </span>
                  )}
                  {dish.discount && (
                    <span className="inline-flex items-center bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
                      <Flame className="w-3 h-3 mr-1" /> {dish.discount}% OFF
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                  <span className="text-xs text-slate-300 flex items-center bg-slate-950/60 px-2.5 py-1 rounded-full backdrop-blur-xs">
                    <Clock className="w-3.5 h-3.5 mr-1 text-gold-400" /> {dish.prep} mins
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <h3 className="font-display font-bold text-lg text-slate-100">{dish.name}</h3>
                    <div className="text-right">
                      {dish.discount && (
                        <div className="text-xs text-slate-500 line-through">₹{dish.price}</div>
                      )}
                      <div className="font-bold text-gold-400 text-lg">₹{discounted}</div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 line-clamp-2 mb-4">{dish.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(dish.id, dish.name)}
                      className="w-full btn-gold py-3 text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Plus className="w-4 h-4" /> Add to Order
                    </button>
                  ) : (
                    <div className="flex items-center justify-between bg-slate-950 border border-gold-500/50 rounded-xl p-1">
                      <button onClick={() => removeFromCart(dish.id)} className="p-2 text-gold-400 hover:bg-slate-800 rounded-lg">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-gold-300 px-4">{qty} in cart</span>
                      <button onClick={() => addToCart(dish.id, dish.name)} className="p-2 text-gold-400 hover:bg-slate-800 rounded-lg">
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

      {/* Cart Footer Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-slate-900/95 backdrop-blur border-t border-slate-800 p-4 shadow-2xl z-40">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingCart className="w-7 h-7 text-gold-400" />
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-gold-500 text-slate-950 rounded-full text-xs flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              </div>
              <div>
                <div className="font-bold text-lg text-gold-300">₹{total.toFixed(0)}</div>
                <div className="text-xs text-slate-400">{cartCount} items • incl. taxes & service</div>
              </div>
            </div>
            <button
              onClick={() => setShowCart(true)}
              className="btn-gold px-8 py-3.5 text-slate-950 font-bold rounded-xl shadow-lg flex items-center gap-2"
            >
              View Cart <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Cart Modal / Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xs" onClick={() => setShowCart(false)} />
          <div className="relative bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-2xl w-full sm:max-w-lg p-6 max-h-[85vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-display font-bold text-gold-300">Your Table Order</h2>
              <button onClick={() => setShowCart(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-4 divide-y divide-slate-800">
              {cartItems.map(({ dish, qty }) => (
                <div key={dish.id} className="pt-3 first:pt-0 flex justify-between items-center">
                  <div>
                    <div className="font-medium text-slate-200">{dish.name}</div>
                    <div className="text-xs text-slate-400">₹{dish.price} × {qty}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gold-400">₹{dish.price * qty}</span>
                    <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800">
                      <button onClick={() => removeFromCart(dish.id)} className="px-2 py-1 text-slate-400">-</button>
                      <span className="px-2 text-sm font-bold">{qty}</span>
                      <button onClick={() => addToCart(dish.id, dish.name)} className="px-2 py-1 text-gold-400">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 space-y-2 text-sm">
              <div className="flex justify-between text-slate-400"><span>Subtotal</span><span>₹{subtotal}</span></div>
              <div className="flex justify-between text-slate-400"><span>GST (5%)</span><span>₹{tax.toFixed(0)}</span></div>
              <div className="flex justify-between text-slate-400"><span>Service Charge (10%)</span><span>₹{service.toFixed(0)}</span></div>
              <div className="flex justify-between text-lg font-bold text-slate-100 border-t border-slate-800 pt-3">
                <span>Grand Total</span><span className="text-gold-400 text-xl">₹{total.toFixed(0)}</span>
              </div>
            </div>

            <Link
              href="/demo/checkout"
              className="mt-6 block w-full btn-gold py-4 text-center text-lg font-bold text-slate-950 rounded-xl shadow-xl flex items-center justify-center gap-2"
            >
              Proceed to Secure Checkout <ArrowRight className="w-5 h-5" />
            </Link>
            <button onClick={() => setShowCart(false)} className="mt-3 w-full py-2 text-sm text-slate-400 hover:text-slate-200">
              Continue adding dishes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
