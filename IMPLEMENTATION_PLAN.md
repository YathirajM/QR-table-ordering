# Restaurant Operating System - Implementation Plan

## Project Overview
Transform the existing QR ordering platform into a complete, commercially-ready Restaurant Operating System with three premium experiences: Public Portal, Customer Ordering, Admin Command Center, and Kitchen Display.

## Current State Analysis

### Working Features
- ✅ Prisma schema with Restaurant, Category, Product, Table, QRToken, Order models
- ✅ Seed data with restaurant "THE URBAN PLATE" (slug: urban-plate)
- ✅ Admin authentication via cookies (admin_session + restaurant_id)
- ✅ Menu API with restaurantSlug fallback for identification
- ✅ Category → Product mapping (manual due to categoryIds array)
- ✅ Admin dashboard with stats, orders, KDS
- ✅ Table management with QR code generation
- ✅ Menu management (categories & products)
- ✅ Order creation with variants/add-ons
- ✅ Order tracking page
- ✅ Cart context with localStorage persistence
- ✅ QR verification API
- ✅ Basic checkout flow

### Issues to Fix
- ❌ Missing cinematic public portal (main entrance)
- ❌ Missing kitchen tablet application (/kitchen-login, /kitchen-display)
- ❌ Missing service staff module
- ❌ Missing inventory management
- ❌ Missing promotions system
- ❌ Missing real-time synchronization
- ❌ Design system needs luxury brand overhaul (Midnight Black × Champagne Gold × Burnt Orange)
- ❌ Missing customer assistance features
- ❌ Missing receipt PDF download
- ❌ Missing multi-restaurant isolation
- ❌ Missing payment gateway integration

---

## PHASE 1: Repository & Architecture Audit ✅ (Completed in analysis)

---

## PHASE 2: Database & Authentication Repair

### 2.1 Verify Database Connection
- Test Supabase/PostgreSQL connection
- Run seed data if empty

### 2.2 Auth System Improvements
- Add role-based access (OWNER, MANAGER, KITCHEN, SERVICE)
- Create separate kitchen PIN authentication
- Add session management utilities

---

## PHASE 3: Main Cinematic Portal (/) - HIGHEST PRIORITY

### 3.1 Design System Setup
- New Tailwind config with luxury colors:
  - Midnight Black: #090909
  - Deep Charcoal: #141414
  - Card Surface: #1D1D1D
  - Champagne Gold: #D4AF62
  - Metallic Gold: #C6A15B
  - Warm Ivory: #F7F4ED
  - Burnt Orange: #D97736
  - Muted Text: #A7A29A

- Typography: Elegant serif display (Playfair Display / Cormorant Garamond) + Modern sans-serif (Inter / DM Sans)

### 3.2 Portal Page (/)
- Full-screen cinematic dark background
- Restaurant logo & brand name
- "THE ART OF DINING. THE INTELLIGENCE OF SERVICE."
- "One destination for exceptional dining, intelligent restaurant management and seamless kitchen operations."
- Three premium destination cards:
  1. **OWNER'S COMMAND CENTER** → /admin/login
  2. **KITCHEN COMMAND CENTER** → /kitchen-login
  3. **THE DINING EXPERIENCE** → Demo mode table selector

### 3.3 Entrance Animations
- Staggered card reveals
- Subtle background parallax
- Gold shimmer on card borders
- Orange accent glow

---

## PHASE 4: Customer Mobile Ordering Experience

### 4.1 QR Menu Page (/qr/[token]) - Enhance
- Brand-consistent header
- Table indicator
- Restaurant status (Open/Closed)
- Search & filter
- Featured/Categories tabs
- Sticky cart button
- Customer assistance button

### 4.2 Menu Components
- Food cards with image, price, tags (veg/bestseller/featured)
- Customization modal (variants, add-ons, special instructions)
- Cart drawer with quantity controls

### 4.3 Checkout (/checkout)
- Customer info form
- Payment method selection (Cash, UPI, Card)
- Coupon code input
- Order summary with taxes/charges
- Place order → redirect to /order/[id]

### 4.4 Order Tracking (/order/[id])
- Visual status timeline
- Live updates (polling + real-time)
- Receipt view with print/download

### 4.5 Receipt (/order/[id]/receipt)
- Professional branded PDF receipt
- Restaurant details, GST, items, totals
- Download/Print actions

### 4.6 Customer Assistance
- Floating action button
- Request types: Waiter, Water, Cutlery, Plates, Bill, Assistance
- Real-time notification to service staff

---

## PHASE 5: Cart & Checkout Enhancements

### 5.1 Cart Persistence
- Already uses localStorage ✅
- Add server-side cart sync for logged-in customers (future)

### 5.2 Payment Integration
- Razorpay/Stripe integration for online payments
- Server-side payment verification
- Cash/UPI/Pay at counter as fallbacks

---

## PHASE 6: Kitchen Display System (Independent Tablet App)

### 6.1 Kitchen Login (/kitchen-login)
- PIN-based authentication per restaurant
- Staff identification
- Session persistence

### 6.2 Kitchen Display (/kitchen-display) - VERTICAL WORKFLOW
**Sections (Stacked Vertically):**
1. **NEW ORDERS** - Orange highlight, ACCEPT button
2. **ACCEPTED** - Blue, ACKNOWLEDGE button
3. **PREPARING** - Orange with timer, START PREPARATION button
4. **READY TO SERVE** - Green highlight, MARK READY button
5. **SERVED/COMPLETED** - Compact history

### 6.3 Kitchen Features
- Black background, gold section titles
- Large touch targets
- Sound notifications for new orders
- Full-screen mode
- Portrait/landscape support
- Connection status indicator
- Offline queue with sync on reconnect

---

## PHASE 7: Admin Desktop Command Center

### 7.1 Dashboard (/admin)
- Revenue, orders, pending, completed stats
- Sales charts (daily/weekly/monthly)
- Recent orders with quick actions
- Service alerts, inventory alerts

### 7.2 Orders Management (/admin/orders)
- Search, filter by status/date
- Order details modal
- Status updates
- Refund workflow
- Receipt generation

### 7.3 Menu Management (/admin/menu) - Enhance
- Category CRUD with drag-drop ordering
- Product CRUD with image upload
- Variants & add-ons management
- Availability scheduling

### 7.4 Table Management (/admin/tables) - Enhance
- Bulk QR generation
- QR code printing layout
- Table status (occupied/available)

### 7.5 Promotions (/admin/promotions) - NEW
- Percentage/fixed discounts
- BOGO, combos, happy hours
- Coupons with usage limits
- Seasonal campaigns

### 7.6 Customers (/admin/customers) - NEW
- Profiles, order history, spending
- Feedback, loyalty points

### 7.7 Staff (/admin/staff) - NEW
- Role-based accounts
- Kitchen/Service/Manager roles
- Activity logs

### 7.8 Payments (/admin/payments) - NEW
- Transaction history
- Failed payments, refunds
- Reconciliation

### 7.9 Analytics (/admin/analytics) - Enhance
- Daily/weekly/monthly revenue
- Best-selling items
- Category performance
- Peak hours
- Payment method breakdown

### 7.10 Settings (/admin/settings) - Enhance
- Restaurant branding editor
- Colors, logo, cover
- Opening hours, holidays
- Taxes, GST, service charges
- Payment method configuration
- Receipt branding
- Notification settings

---

## PHASE 8: Service Management Module

### 8.1 Service Login (/service-login)
- Staff PIN authentication

### 8.2 Service Dashboard (/service-dashboard)
- Customer requests (Waiter, Water, Bill, etc.)
- Request lifecycle: New → Acknowledged → In Progress → Completed
- Table map view
- Priority indicators
- Push notifications

---

## PHASE 9: Inventory & Stock Management

### 9.1 Ingredients Management
- Ingredients with units, suppliers
- Stock quantities, low-stock alerts
- Purchase orders, stock adjustments
- Wastage records

### 9.2 Recipe Integration (Future)
- Link products to ingredient recipes
- Auto-deduct on order
- Availability based on stock

---

## PHASE 10: Real-Time Synchronization

### 10.1 Technology Choice
- **Socket.io** with custom server or **Pusher** or **Supabase Realtime**
- Recommendation: Socket.io on same Next.js server (simpler deployment)

### 10.2 Events to Sync
- New order → Admin, Kitchen, Customer
- Kitchen status change → Admin, Customer
- Service request → Service staff, Customer
- Cart updates (optional)

### 10.3 Implementation
- WebSocket server in Next.js API routes
- Client-side connection manager
- Reconnection with exponential backoff
- Event persistence for offline recovery

---

## PHASE 11: Security Hardening

### 11.1 Authentication
- Secure HTTP-only cookies
- CSRF protection
- Rate limiting on auth endpoints

### 11.2 Authorization
- Restaurant-level data isolation on ALL APIs
- Role-based route guards
- QR token verification (HMAC-SHA256)

### 11.3 Payment Security
- Server-side price calculation
- Payment verification webhooks
- Idempotency keys

### 11.4 Input Validation
- Zod schemas on all API inputs
- SQL injection prevention (Prisma)
- XSS prevention

---

## PHASE 12: Performance & Responsiveness

### 12.1 Mobile-First (Customer)
- Test: 360px, 390px, 430px
- Optimize images (Next/Image)
- Minimize bundle size

### 12.2 Desktop-First (Admin)
- Test: 1280px, 1440px, 1920px
- Virtualized lists for large datasets

### 12.3 Tablet-First (Kitchen)
- Portrait & landscape
- Touch-optimized

---

## PHASE 13: End-to-End Testing

### 13.1 Full Journey Test
1. Open deployed domain → Portal
2. Admin login → Create category/product
3. Create table → Generate QR
4. Scan QR on phone → Menu loads
5. Add to cart → Checkout → Cash payment
6. Admin sees order → Kitchen sees order
7. Kitchen: Accept → Acknowledge → Prepare → Ready → Serve
8. Customer tracks → Receipt generated
9. Request waiter → Service completes
10. Verify analytics

### 13.2 Edge Cases
- Multiple simultaneous orders
- Failed payments
- Duplicate submissions
- Invalid QR tokens
- Network disconnection/reconnection

---

## PHASE 14: Production Deployment Prep

### 14.1 Environment Variables
- DATABASE_URL, DIRECT_URL
- ADMIN_EMAIL, ADMIN_PASSWORD
- QR_SECRET
- STRIPE/RAZORPAY keys
- NEXT_PUBLIC_APP_URL

### 14.2 Build & Deploy
- `npm run build` → Vercel/Cloudflare Pages
- Database migrations
- Health checks

---

## File Structure Changes

### New Files to Create
```
/src/app/
  /portal/page.tsx              # Main cinematic entrance
  /kitchen-login/page.tsx       # Kitchen PIN login
  /kitchen-display/page.tsx     # Kitchen tablet app
  /service-login/page.tsx       # Service staff login
  /service-dashboard/page.tsx   # Service dashboard
  /order/[id]/receipt/page.tsx  # Professional receipt
  /admin/promotions/page.tsx    # Promotions management
  /admin/customers/page.tsx     # Customer management
  /admin/staff/page.tsx         # Staff management
  /admin/payments/page.tsx      # Payments reconciliation
  /admin/inventory/page.tsx     # Inventory management

/src/components/
  /portal/                      # Portal components
  /kitchen/                     # Kitchen components
  /service/                     # Service components
  /inventory/                   # Inventory components
  /receipt/                     # Receipt components

/src/lib/
  /realtime.ts                  # WebSocket client
  /auth.ts                      # Auth utilities
  /payments.ts                  # Payment integration
  /pdf.ts                       # PDF generation

/src/app/api/
  /kitchen/                     # Kitchen APIs
  /service/                     # Service APIs
  /inventory/                   # Inventory APIs
  /promotions/                  # Promotions APIs
  /realtime/                    # WebSocket endpoint
  /payments/                    # Payment webhooks
```

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Database connection failures | High | Retry logic, connection pooling, graceful degradation |
| Real-time sync complexity | High | Start with polling fallback, add WebSocket incrementally |
| Payment integration | High | Use established providers (Stripe/Razorpay), test thoroughly |
| Multi-restaurant isolation | Medium | Enforce restaurantId on every query, add middleware |
| Performance on mobile | Medium | Optimize images, lazy load, code splitting |
| Kitchen offline handling | Medium | Local queue with sync on reconnect |

---

## Success Criteria

- ✅ Portal loads in <2s with cinematic entrance
- ✅ Customer can order from QR scan to receipt in <3 min
- ✅ Kitchen receives order in <1s of placement
- ✅ Admin sees real-time updates
- ✅ All 30 E2E test steps pass
- ✅ Build passes with 0 TypeScript errors
- ✅ Lighthouse score >90 on mobile & desktop