# SY Taxi Touring — Laravel 13 RESTful API Backend

This directory contains the complete **Laravel 13** RESTful API for **SY Taxi Touring** (`www.SYtaxitours.sc`), mirroring the exact `/api/v1/*` contract consumed by the React + TypeScript frontend.

## Tech Stack
- PHP `^8.3`
- Laravel Framework `^13.0`
- Laravel Sanctum `^4.0` (Bearer token auth for Owner Admin Dashboard)
- MySQL 8+ / PostgreSQL 16+ / SQLite (local development)

## Quick Start

```bash
cd laravel-api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8000
```

Configure the frontend `.env` to point to the Laravel server:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

## Key API Endpoints

### Public
- `GET /api/v1/bootstrap` — Initial payload (settings, tours, destinations, published reviews, Instagram gallery)
- `GET /api/v1/tours?category={slug}` — Active tours catalog
- `GET /api/v1/tours/{slug}` — Single tour details
- `GET /api/v1/destinations` — Mahé destinations (including Anse Lazio clearly flagged as Praslin)
- `GET /api/v1/reviews` — Only owner-approved genuine reviews
- `GET /api/v1/instagram-posts` — Turkish tour Instagram feed & Reels curation
- `POST /api/v1/luggage-enquiries` — Submit 11-field luggage transfer enquiry (generates `SYL-YYYY-XXXX` ref)
- `POST /api/v1/contact-enquiries` — Submit general contact enquiry (generates `SYC-YYYY-XXXX` ref)
- `POST /api/v1/reviews` — Submit visitor feedback (`pending` moderation until approved by owner)
- `POST /api/v1/booking-intents` — Track SY Ride booking handoffs

### Owner Admin (`auth:sanctum` Bearer token)
- `GET /api/v1/admin/status` — Checks whether initial admin account setup is complete
- `POST /api/v1/admin/setup` — One-time owner account creation when database has no admin user
- `POST /api/v1/admin/login` — Authenticate and receive Sanctum token
- `GET /api/v1/admin/dashboard` — Counts & recent enquiries
- `POST/PUT/DELETE /api/v1/admin/tours` — Manage tours, prices & Turkish copy
- `GET/POST/PATCH/DELETE /api/v1/admin/reviews` — Moderate genuine customer reviews
- `GET/PATCH /api/v1/admin/luggage-enquiries` — Manage & quote luggage requests
- `GET/PATCH /api/v1/admin/contact-enquiries` — Track general enquiries
- `PUT /api/v1/admin/settings` — Update SY Ride URL, WhatsApp numbers, Instagram link, hero text, announcements
- `POST/DELETE /api/v1/admin/instagram-posts` — Curate Turkish tour Instagram photos & Reels

## Security Safeguards
- Input validation via Laravel `validate()` on every mutation endpoint
- Parameterized Eloquent queries (no raw SQL interpolation)
- Rate limiting on public forms (`throttle:15,1`) and admin login (`throttle:10,1`)
- No wildcard CORS; strictly reads allowed origins from `FRONTEND_URLS`
- Bcrypt/Argon2 password hashing via Laravel's `Hash` facade and Sanctum Bearer tokens
