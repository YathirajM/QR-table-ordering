# Deployment Guide: Luxury Gold Restaurant Platform

## ✅ Project Status
- **Build**: ✅ Successful (21 routes compiled)
- **TypeScript**: ✅ Clean
- **Demo**: ✅ Running at `http://localhost:3002`
- **Git**: ✅ 50 source files committed

---

## 🚀 GitHub Setup

### 1. Create GitHub Repository
```bash
# Go to https://github.com/new
# Repository name: luxury-gold-platform
# Description: Premium Restaurant Management SaaS Platform
# Public or Private (your choice)
# DON'T initialize with README (we have one)
```

### 2. Push to GitHub
```bash
cd /home/fxyathi/luxury-gold-platform

# Add your GitHub remote (replace with your username)
git remote add origin https://github.com/YOUR_USERNAME/luxury-gold-platform.git

# Push to GitHub
git push -u origin main
```

---

## 🌐 Vercel Deployment

### 1. Connect to Vercel
- Go to https://vercel.com/new
- Import your GitHub repository: `luxury-gold-platform`
- Vercel will auto-detect Next.js

### 2. Configure Environment Variables
In Vercel Project Settings → Environment Variables, add:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzdk_test_xxx
RAZORPAY_API_SECRET=your-razorpay-secret
```

### 3. Deploy
Click **Deploy** — Vercel will build and deploy automatically.

---

## 🗄️ Supabase Database Setup

### 1. Create Supabase Project
- Go to https://supabase.com/dashboard
- New Project → Name: `luxury-gold-restaurant`
- Save the API keys

### 2. Run Schema Migration
In Supabase SQL Editor, run `database/schema.sql`:

```sql
-- Copy contents of database/schema.sql and execute
```

### 3. Configure Auth
- Authentication → Settings → Enable Email/Password
- Add redirect URLs: `https://your-vercel-app.vercel.app/auth/callback`
- Enable Realtime for `orders` table

### 4. Set Up RLS Policies
After schema runs, configure Row Level Security policies for multi-tenant isolation.

---

## 💳 Razorpay Setup (UPI Payments)

1. Create account at https://dashboard.razorpay.com
2. Get Test Keys from Settings → API Keys
3. Add to Vercel env vars (see above)
4. For production, complete KYC and switch to Live Keys

---

## 📱 Testing the Platform

### Demo Mode (No Supabase Required)
- Landing: `https://your-app.vercel.app/`
- Customer Menu: `https://your-app.vercel.app/demo/menu`
- Checkout: `https://your-app.vercel.app/demo/checkout`
- Track Order: `https://your-app.vercel.app/demo/track`

### Full Platform (Requires Supabase)
- Login: `https://your-app.vercel.app/login`
- Dashboard: `https://your-app.vercel.app/dashboard`
- KDS: `https://your-app.vercel.app/dashboard/kds/main`
- Tables: `https://your-app.vercel.app/dashboard/tables`
- Analytics: `https://your-app.vercel.app/dashboard/analytics`

---

## 🔧 Local Development

```bash
cd /home/fxyathi/luxury-gold-platform

# Install dependencies (already done)
npm install

# Copy environment template
cp .env.example .env.local
# Edit .env.local with your Supabase keys

# Run dev server
npm run dev

# Open http://localhost:3000
```

---

## 📋 Pre-Deployment Checklist

- [ ] GitHub repo created and pushed
- [ ] Supabase project created
- [ ] Database schema applied
- [ ] RLS policies configured
- [ ] Razorpay test keys obtained
- [ ] Vercel project connected
- [ ] Environment variables set in Vercel
- [ ] First deploy successful
- [ ] Test customer flow end-to-end
- [ ] Test KDS with multiple orders
- [ ] Test admin dashboard functions
- [ ] Configure custom domain (optional)

---

## 📁 Project Structure

```
luxury-gold-platform/
├── app/
│   ├── [restaurantSlug]/
│   │   ├── table/[tableNumber]/     # Customer QR Menu
│   │   ├── checkout/                 # Payment flow
│   │   └── order/[orderId]/          # Order tracking
│   ├── dashboard/
│   │   ├── page.tsx                  # Overview
│   │   ├── orders/                   # Order management
│   │   ├── kds/[station]/            # Kitchen Display
│   │   ├── tables/                   # Table & QR management
│   │   ├── menu/                     # Menu management
│   │   ├── analytics/                # Sales analytics
│   │   ├── offers/                   # Discounts
│   │   ├── staff/                    # Team management
│   │   ├── settings/                 # Restaurant config
│   │   └── waiter/                   # Waiter portal
│   ├── demo/                         # Demo mode (no auth)
│   │   ├── menu/                     # Customer menu
│   │   ├── checkout/                 # Payment demo
│   │   └── track/                    # Live tracking demo
│   └── login/                        # Auth page
├── components/ui/                    # Reusable UI components
├── lib/                              # Supabase client, utils
├── types/                            # TypeScript definitions
├── database/schema.sql               # PostgreSQL schema
└── .env.example                      # Environment template
```

---

## 🎨 Design System (Luxury Gold)

- **Primary**: Gold (#E6B300, #FFD44D)
- **Secondary**: Terracotta (#867D5D, #D2C9BD)
- **Fonts**: Playfair Display (headings), Inter (body)
- **Style**: Glass morphism, gold shadows, elegant animations

---

## 💰 Pricing Strategy (For Your SaaS)

| Plan | Monthly | Features |
|------|---------|----------|
| Starter | ₹2,999 | 10 tables, basic analytics |
| Professional | ₹5,999 | 30 tables, KDS, offers |
| Enterprise | ₹12,999 | Unlimited, white-label, API |

---

## 📞 Support

For deployment issues:
1. Check Vercel build logs
2. Verify all env vars are set
3. Ensure Supabase is accessible
4. Check Razorpay webhook URLs

**Next Steps**: Push to GitHub → Connect Vercel → Configure Supabase → Deploy!