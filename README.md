# KiddoMart - Next.js Kids E-commerce Starter

Production-ready starter built with Next.js App Router, Tailwind CSS, MongoDB integration, and
a dedicated Node.js backend for authentication and business APIs.

## Features

- Next.js 16 App Router + TypeScript
- Tailwind CSS (with `forestGreen` theme color)
- Scalable folder architecture
- MongoDB-ready product model + CRUD API routes
- Backend JWT auth with protected `/admin` route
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

3. Start frontend dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Separate Node.js backend

A dedicated Express + MongoDB backend now lives in `backend/` and mirrors the existing API surface.

1. Configure env (frontend + backend):

```bash
cp .env.example .env.local
cp backend/.env.example backend/.env
```

2. Start backend:

```bash
npm run dev:backend
```

3. Keep frontend running:

```bash
npm run dev
```

4. Frontend integration:

- Set `NEXT_PUBLIC_API_BASE_URL=http://localhost:5000` in `.env.local`.
- Frontend fetch calls now resolve through this base URL, so UI talks to the separate backend.

## API routes (mirrored in backend)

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

All business/auth routes are served from the separate backend:

- `http://localhost:5000/api/...`

## Authentication

- Login endpoint: `POST /api/auth/login`
- Session endpoint: `GET /api/auth/me`
- Logout endpoint: `POST /api/auth/logout`
- Customer signup endpoint: `POST /api/auth/register`
- Tokens are JWT-based and used for admin/business API authorization.
- First admin setup:
  - set `AUTH_ADMIN_EMAIL` and `AUTH_ADMIN_PASSWORD` in `.env.local` (and/or `backend/.env`)
  - sign in once via `/sign-in` with those credentials
  - admin user is auto-created/synced in DB with role `admin`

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
