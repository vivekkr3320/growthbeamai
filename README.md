# GrowthBeamAI

Production-ready local business lead generation SaaS. Search by category and location, extract contacts from Google Places, pay only for successful leads.

## Stack

- **Next.js 15+** (App Router)
- **TypeScript** · **Tailwind CSS** · **shadcn-style UI**
- **Prisma** · **PostgreSQL**
- **Clerk** authentication
- **Razorpay** payments (₹499 starter pack, 300 credits)
- **Google Places API**

## Features

- Landing, pricing, and auth pages
- **10 free trial leads** per new user (no payment; email-uniqueness prevents abuse)
- Dashboard: free leads + paid credits, search, results with smart insights, CSV export, billing
- **Rule-based lead insights** (ratings, reviews, website/email gaps — no AI APIs)
- Free leads consumed before paid credits; 3 credits per successful paid lead
- Server-side credit validation and duplicate payment protection
- Rate limiting on search and payment APIs
- Lightweight email extraction from business websites

## Getting started

### 1. Clone and install

```bash
cd growthbeam-ai
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in all values.

### 3. Database

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/search` | POST | Generate leads |
| `/api/payments/create-order` | POST | Create Razorpay order |
| `/api/payments/verify` | POST | Verify payment & add credits |
| `/api/leads/export` | GET | CSV export |
| `/api/user/credits` | GET | Current credit balance |

## Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables from `.env.example`
4. Attach a PostgreSQL database (Neon / Vercel Postgres / Supabase)
5. Run migrations: `npx prisma migrate deploy`
6. Deploy

Set `NEXT_PUBLIC_APP_URL` to your production domain.

## Google Places setup

Enable **Places API** and **Places API (Legacy)** if needed in Google Cloud Console. Restrict the API key to Places endpoints and your domain.

## Razorpay setup

Use test keys for development. Enable payment capture and webhook signing in production. Verify `RAZORPAY_KEY_SECRET` is only used server-side.

## Pricing

| Pack | Price | Credits | Leads (~) |
|------|-------|---------|-----------|
| Starter | ₹499 | 300 | ~100 |

## License

Private — All rights reserved.
