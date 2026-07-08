# Furniture Shop Web Application

A full-stack furniture e-commerce application built with a decoupled React/Vite single-page frontend and a Laravel REST API backend. The project demonstrates a practical online store workflow: browsing furniture by category and room type, managing a cart, checking out with COD or Stripe PaymentIntent payments, and operating an authenticated admin dashboard.

## Overview

Furniture retailers need a storefront that supports product discovery, order placement, and back-office management without coupling the customer UI to server-rendered pages. This project solves that with a React SPA consuming Laravel API endpoints protected by Laravel Sanctum.

The main trade-off is a clear separation between frontend and backend projects. It adds setup steps for two runtimes, but it keeps the API reusable and makes the admin/customer interfaces easier to evolve independently.

## Key Features

- Customer registration, login, profile updates, password reset, and protected account pages.
- Admin authentication with role-based access control for privileged management routes.
- Product catalog with categories, room types, featured products, latest products, and product details.
- Cart persistence through frontend context and local storage.
- Checkout flow with COD and Stripe PaymentIntent card payment support.
- Temporary image upload flow for product creation and gallery management.
- Product image resizing/optimization with large and small variants.
- Admin CRUD for products, categories, room types, users, shipping charges, and orders.
- Admin dashboard analytics for users, orders, and product trends.
- Laravel migrations and seeders for reproducible database setup.

## Tech Stack

**Frontend**

- React 19
- Vite 7
- React Router
- Bootstrap / React Bootstrap
- Stripe React SDK
- Chart.js
- Sass

**Backend**

- PHP 8.2+
- Laravel 12
- Laravel Sanctum
- MySQL or SQLite
- Stripe PHP SDK
- Intervention Image
- PHPUnit

## Architecture / System Flow

```text
React/Vite SPA
  -> REST API requests through frontend/src/components/common/http.jsx
  -> Laravel API routes in backend/routes/api.php
  -> Controllers, middleware, models, migrations
  -> MySQL/SQLite database
  -> Stripe PaymentIntent API for card checkout
  -> Public upload directory for product image output
```

Customer routes use Sanctum tokens for account, order, and payment actions. Admin routes use authenticated API requests plus role middleware for sensitive user-management operations.

For product images, the admin uploads a temporary image first. After product details are saved, selected temporary files are attached to the product gallery and processed into large/small display variants.

## Project Structure

```text
.
├── backend/                 # Laravel REST API
│   ├── app/                 # Controllers, middleware, models, providers
│   ├── config/              # Laravel configuration
│   ├── database/            # Migrations, factories, seeders
│   ├── routes/api.php       # Public, customer, and admin API routes
│   ├── storage/             # Runtime storage placeholders
│   ├── tests/               # PHPUnit tests
│   └── composer.json        # PHP dependencies and scripts
├── frontend/                # React/Vite SPA
│   ├── src/components/      # Customer, admin, common, and context components
│   ├── src/assets/          # Static frontend assets
│   ├── package.json         # Node dependencies and scripts
│   └── vite.config.js
├── README.md
├── .gitignore
└── .env.example
```

## Getting Started

### Prerequisites

- PHP 8.2+
- Composer
- Node.js 20+
- npm
- MySQL, or SQLite for local development
- Stripe test account keys for card payment testing

### Backend Installation

```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

The API runs at `http://localhost:8000` by default.

### Frontend Installation

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The Vite app runs at `http://localhost:5173` by default.

## Environment Variables

Use safe local values only. Never commit real `.env` files.

Backend variables are defined in `backend/.env.example`:

- `APP_NAME`, `APP_ENV`, `APP_KEY`, `APP_DEBUG`, `APP_URL`
- `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`
- `SANCTUM_STATEFUL_DOMAINS`, `SESSION_DOMAIN`
- `MAIL_*` values for password reset email
- `STRIPE_SECRET_KEY`

Frontend variables are defined in `frontend/.env.example`:

- `VITE_API_BASE_URL`
- `VITE_STRIPE_PUBLIC_KEY`

## Screenshots

Add current screenshots before publishing the portfolio page:

- `docs/screenshots/home.png`
- `docs/screenshots/shop.png`
- `docs/screenshots/product-detail.png`
- `docs/screenshots/cart-checkout.png`
- `docs/screenshots/admin-dashboard.png`
- `docs/screenshots/admin-product-editor.png`

## Technical Highlights

- Decoupled React SPA and Laravel REST API architecture.
- Token-based authentication with Laravel Sanctum.
- Role-based middleware for admin-only workflows.
- Stripe PaymentIntent flow that creates the payment on the server and confirms the card payment in React.
- Temporary image upload pipeline for product galleries.
- Image processing with resized large/small product variants.
- Dashboard analytics endpoints for portfolio-friendly operational metrics.

## Challenges and Solutions

**Payment security:** Stripe card confirmation happens in the frontend, while the backend creates the PaymentIntent using the secret key. This keeps secret credentials out of browser code.

**Image management:** Product creation needs images before the product record is finalized. Temporary uploads solve this by staging files first, then attaching them to the product gallery.

**Separated runtimes:** React and Laravel run as separate apps. Environment examples and setup steps document the API URL and CORS/session assumptions explicitly.

## Limitations

- Payment flow is configured for Stripe test mode and requires valid local Stripe keys.
- Uploaded product images are runtime/generated files and are intentionally not committed.
- The current UI is optimized for a portfolio demo, not a hardened production deployment.
- Additional automated tests should be added around checkout, role permissions, and image upload edge cases.

## Author

Dustin Dinh

Portfolio project repository: `https://github.com/dustin-dinh/furniture-shop-web-application`
