'use client';

import { Star, Utensils, QrCode, ChefHat, BarChart3, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const features = [
  { icon: QrCode, title: 'QR Table Ordering', desc: 'Guests scan, browse, and order from their table' },
  { icon: ChefHat, title: 'Kitchen Display', desc: 'Touch-optimized KDS with live order flow' },
  { icon: BarChart3, title: 'Owner Analytics', desc: 'Revenue, bestsellers, and payment insights' },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gold-50 via-white to-terracotta-50">
      {/* Nav */}
      <nav className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
            <Utensils className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-display font-bold text-terracotta-800">Luxury Dine</span>
        </div>
        <Link
          href="/login"
          className="btn-gold px-6 py-2.5 text-sm text-white"
        >
          Staff Sign In
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 text-center">
        <div className="inline-flex items-center bg-gold-100 text-gold-700 text-sm px-4 py-1.5 rounded-full mb-6">
          <Star className="w-4 h-4 mr-2" />
          Premium Restaurant Management Platform
        </div>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-terracotta-800 mb-6 leading-tight">
          Elevate Your <span className="text-gold-500">Dining Experience</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          QR table ordering, live kitchen display, waiter tools, and a complete owner dashboard — everything a modern restaurant needs.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/demo/menu" className="btn-gold px-8 py-4 text-lg text-white inline-flex items-center justify-center">
            Try Customer Menu
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
          <Link
            href="/dashboard"
            className="px-8 py-4 text-lg rounded-full border-2 border-gold-300 text-terracotta-700 hover:bg-gold-50 transition inline-flex items-center justify-center"
          >
            Open Dashboard
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="glass-card p-8 text-center">
              <div className="w-14 h-14 gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                <f.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-display font-bold text-terracotta-800 mb-2">{f.title}</h3>
              <p className="text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo links */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="glass-card p-8">
          <h2 className="text-2xl font-display font-bold text-terracotta-800 mb-6 text-center">Explore the Platform</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { href: '/demo/menu', label: 'Customer Menu', icon: Utensils },
              { href: '/dashboard/kds/main', label: 'Kitchen Display', icon: ChefHat },
              { href: '/dashboard/waiter', label: 'Waiter Dashboard', icon: QrCode },
              { href: '/dashboard', label: 'Admin Dashboard', icon: BarChart3 },
            ].map(l => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center p-4 bg-gold-50/60 hover:bg-gold-100 rounded-xl transition"
              >
                <l.icon className="w-5 h-5 text-gold-600 mr-3" />
                <span className="font-medium text-terracotta-700">{l.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="text-center pb-10 text-sm text-slate-400">
        Luxury Gold Platform — demo mode with sample data
      </footer>
    </main>
  );
}