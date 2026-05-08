# KiddoMart - Next.js Kids E-commerce Starter

Production-ready starter built with Next.js App Router, Tailwind CSS, MongoDB integration, and
NextAuth credentials-based admin authentication.

## Features

- Next.js 16 App Router + TypeScript
- Tailwind CSS (with `forestGreen` theme color)
- Scalable folder architecture
- MongoDB-ready product model + CRUD API routes
- NextAuth starter auth with protected `/admin` route
- ESLint + Prettier
- Dockerized production build
- GitHub Actions CI (lint + build)

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment file:

```bash
cp .env.example .env.local
```

3. Start dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API routes

- `GET /api/products` - list products
- `POST /api/products` - create a product
- `GET /api/products/:id` - get one product
- `PATCH /api/products/:id` - update product
- `DELETE /api/products/:id` - delete product
- `POST /api/orders` - place order
- `GET /api/orders` - list orders (admin)
- `PUT /api/orders/:id` - update order status/payment status (admin)
- `GET /api/testimonials` - list testimonials
- `POST /api/testimonials` - create testimonial (admin)
- `PUT /api/testimonials/:id` - update testimonial (admin)
- `DELETE /api/testimonials/:id` - delete testimonial (admin)
- `POST /api/payments/razorpay/order` - create Razorpay order
- `POST /api/payments/razorpay/verify` - verify Razorpay payment

## Auth starter

- Credentials login is now database-backed (hashed passwords with bcrypt).
- Customer registration endpoint: `POST /api/auth/register` (used by `/sign-up`).
- First admin setup:
  - set `AUTH_ADMIN_EMAIL` and `AUTH_ADMIN_PASSWORD` in `.env.local`
  - sign in once via `/sign-in` with those credentials
  - admin user is auto-created in DB with role `admin`
- `/admin` and admin APIs are protected by role-based middleware/guards.
- `/admin/orders/:id` shows full order detail with line items and address.

## Payments

Razorpay integration is wired for card/UPI checkout flows.

Required environment variables:

- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`

## Quality checks

```bash
npm run lint
npm run build
npm run format
```

## Docker

```bash
docker build -t kiddomart .
docker run -p 3000:3000 --env-file .env.local kiddomart
```
