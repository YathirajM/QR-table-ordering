# Luxury Gold - Restaurant Management Platform

A premium, production-ready Restaurant Management SaaS Platform for fine dining establishments, hotel restaurants, and upscale food businesses.

## 🎯 Theme: Luxury Gold

Inspired by the golden luxury aesthetic, this platform combines elegance with functionality. Perfect for:
- 5-star hotels
- Fine dining restaurants
- Luxury hotel restaurants
- Premium buffet hotels
- Wedding venues

## ✨ Features

### Customer QR Ordering
- Unique QR codes per table
- Beautiful, responsive menu interface
- Food photography and descriptions
- Item customization (variants, add-ons, special instructions)
- Cart management with tax/service breakdown
- Multiple payment options

### Order Tracking
- Real-time status updates: Placed → Acknowledged → Preparing → Ready → Served → Completed
- Estimated preparation time display
- Live updates via Supabase real-time

### Kitchen Display System (KDS)
- Touch-optimized tablet interface
- Five status columns: NEW, ACKNOWLEDGED, PREPARING, READY, SERVED
- Sound notifications for new orders
- Visual highlighting for delayed orders
- Preparation timers

### Waiter Dashboard
- Table status visualization
- Ready orders queue
- Payment tracking
- Order assignment management

### Admin Dashboard
- Complete multi-tenant management
- Table & QR code generation
- Menu management with categories
- Staff & role management
- Offers & discounts
- Analytics & reports
- Financial dashboard

### Payment System (India-focused)
- UPI integration (Razorpay)
- Cash payments
- Card payments
- Pay at counter
- Request waiter for payment

### Design Features
- Gold & terracotta luxury color scheme
- Playfair Display typography for elegance
- Glass-morphism cards
- Fully responsive (mobile, tablet, desktop)
- Dark/light mode toggle

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom gold theme
- **Database:** PostgreSQL (Supabase)
- **Authentication:** Supabase Auth
- **Real-time:** Supabase Realtime
- **QR Codes:** qrcode-react
- **Charts:** Built with Tailwind

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Supabase account
- (Optional) Razorpay account for UPI

### Installation

```bash
cd luxury-gold-platform

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run development server
npm run dev
```

### Environment Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_API_SECRET=your_razorpay_secret
```

### Database Setup

1. Create a new Supabase project
2. Run the migration:
```bash
# In Supabase SQL editor, run database/schema.sql
```
3. Enable Row Level Security for all tables
4. Set up auth triggers

## 📱 Architecture

### Multi-Tenant SaaS
- Each restaurant has isolated data
- Role-based access control
- No cross-tenant data leakage

### User Roles
- **Owner:** Full administrative access
- **Manager:** Table & menu management, reports
- **Waiter:** Order taking, serving, payments
- **Kitchen Staff:** KDS operations only

## 🌐 URLs

After deployment:
- **Admin Dashboard:** `https://yourdomain.com/dashboard`
- **Customer Menu:** `https://yourdomain.com/r/[restaurant]/[table]`
- **Order Tracking:** `https://yourdomain.com/r/[restaurant]/order/[orderId]`

## 🤖 Generated with [Claude Code](https://claude.com/claude-code)

A complete restaurant management platform created with the Claude Agent SDK.