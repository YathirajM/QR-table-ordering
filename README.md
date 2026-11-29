# Restaurant QR Ordering Platform

A premium dine-in restaurant QR ordering and management SaaS platform.

## Features

- **Customer Ordering Website** - Mobile-first responsive design for browsing menus and placing orders
- **Restaurant Admin Dashboard** - Full order and product management interface
- **Kitchen Display System (KDS)** - Real-time order tracking for kitchen staff
- **Secure QR Table System** - Signed table tokens prevent unauthorized table access
- **Shopping Cart** - Persistent cart with product customization support
- **Checkout System** - Server-side price calculation with coupon support
- **Payment Integration** - Razorpay-ready architecture with signature verification

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Database**: Prisma ORM with PostgreSQL
- **UI Components**: Radix UI primitives with shadcn/ui pattern
- **QR Generation**: qrcode library with secure token signing
- **Deployment**: Cloudflare Pages with Functions

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Supabase account (optional, for storage)
- Razorpay account (for payments)

### Installation

```bash
git clone https://github.com/YathirajM/QR-table-ordering.git
cd restaurant-qr-ordering-platform
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Random secret for session encryption
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Your Razorpay public key
- `RAZORPAY_KEY_SECRET` - Your Razorpay secret key

### Database Setup

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run start
```

## Architecture

The platform uses a multi-tenant architecture with restaurant-scoped data isolation. Key security features:

- QR tokens are cryptographically signed, preventing URL manipulation
- All prices are calculated server-side
- Payment signatures are verified before marking orders as paid
- Restaurant data is isolated through database policies

## Demo

The platform includes a demo mode with "The Urban Plate" restaurant for testing:

- Admin credentials: `admin@urbanplate.com` / `admin123`
- Demo QR codes follow the format: `tableid.signature`
- Payment is in test mode with clearly marked demo transactions

## Deployment to Cloudflare

1. Install Wrangler: `npm install -g wrangler`
2. Log in: `wrangler login`
3. Deploy: `wrangler pages deploy .`

## Project Structure

```
src/
├── app/           # Next.js App Router pages
│   ├── api/       # API routes
│   ├── qr/        # QR table access
│   └── page.tsx   # Homepage
├── components/    # Reusable UI components
├── lib/           # Utilities and database client
└── prisma/        # Database schema and migrations
```

## License

MIT - Commercial use requires proper licensing.