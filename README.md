# SY Taxi Touring — Full-Stack Web Application

Modern, mobile-responsive tourism and taxi booking website for **SY Taxi Touring** (`www.SYtaxitours.sc`), built with a **React + TypeScript** frontend and a **Laravel 13** RESTful API backend.

## Project Structure

- **`src/`** — React 19 + TypeScript + Tailwind CSS v4 + Framer Motion frontend
  - Multilingual support: **English (EN)**, **French (FR)**, and **Turkish (TR)**
  - Dedicated **Turkish Language Tours** page with Instagram gallery and live scannable QR code
  - Integrated **SY Ride** booking launcher & floating **WhatsApp** enquiries (`+248 2586620`)
  - Complete **Luggage Transfer** 11-field enquiry form & **Contact** form
  - Authentic **Reviews** integration (Google Business Profile & TripAdvisor links, moderated submissions, zero fabricated ratings)
  - Owner **Admin Dashboard** (`/admin`) for managing tours, prices, enquiries, reviews, Instagram posts, and site settings
  - Full technical SEO: Schema.org JSON-LD (`TaxiService`, `LocalBusiness`, `TouristTrip`, `FAQPage`), `robots.txt` (`OAI-SearchBot`, `GPTBot`, `Googlebot`), and `sitemap.xml`
- **`laravel-api/`** — Complete standalone **Laravel 13** RESTful API backend (PHP 8.3, Sanctum Bearer auth, migrations, Eloquent models, seeders, controllers, CORS config)
- **`server.ts`** — Lightweight Express REST API mirror used exclusively for live preview hosting on port 3000 with the exact same `/api/v1/*` contract

## Running Locally

### Frontend + Preview API
```bash
npm install
npm run dev
```

### Standalone Laravel 13 Backend
```bash
cd laravel-api
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8000
```

Then set `VITE_API_BASE_URL=http://localhost:8000/api/v1` in your root `.env` file.

## Testing
```bash
npx --yes tsx --test src/utils/validation.test.ts
```
