# ExpiryGuard

> IoT-powered smart expiry date notification system — built on the **Kronix Design System**.

A full-stack MERN application that tracks product expiry dates, auto-scans barcodes, and emails you before anything expires. No hardware required.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Tailwind CSS, Kronix Design System |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Barcode | html5-qrcode + Open Food Facts API |
| Email | Nodemailer + Gmail SMTP |
| Scheduler | node-cron |

---

## Project Structure

```
expiryguard/
├── server/
│   ├── models/          User.js, Product.js
│   ├── routes/          auth.js, products.js, barcode.js
│   ├── middleware/       authMiddleware.js
│   ├── services/         notificationService.js, cronService.js
│   ├── server.js
│   ├── iotSimulator.js
│   └── .env
└── client/
    └── src/
        ├── components/   Navbar, LandingNavbar, BarcodeScanner, ProductCard…
        ├── pages/        Landing, Login, Register, Dashboard, AddProduct…
        ├── context/      AuthContext.js
        └── utils/        api.js, dateHelpers.js
```

---

## Setup

### 1. Clone & Install

```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env` in `/server` and fill in your values:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/expiryguard
JWT_SECRET=your_super_secret_jwt_key_here
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
PORT=5000
```

**Gmail App Password:** Go to Google Account → Security → 2-Step Verification → App Passwords. Generate one for "Mail".

### 3. Run the App

```bash
# Terminal 1 — server
cd server
npm run dev

# Terminal 2 — client
cd client
npm start
```

The app will be at **http://localhost:3000**. API runs on **http://localhost:5000**.

### 4. IoT Simulator

```bash
# 1. Get a JWT token by logging in via the UI or:
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password"}'

# 2. Set the token in server/.env:
IOT_TEST_TOKEN=eyJhbGciOiJIUzI1Ni...

# 3. Run the simulator
cd server
node iotSimulator.js
```

---

## Features

### Landing Page (Kronix Design System)
- **Glassmorphism navbar** with scroll-aware backdrop blur
- **Hero** with live dashboard mockup built in HTML/CSS
- **Logo marquee** — infinite scrolling trusted brands strip
- **Features section** — 6 feature cards with lime-green icon containers
- **How It Works** — 3-step process with giant faint step numbers
- **Stats section** — large bold numbers with lime accent
- **Testimonials** — 6 user reviews with star ratings
- **Contact page** — full form with contact info panel
- **Final CTA** — conversion section with radial glow

### Dashboard App
- Product inventory with status filter tabs
- Barcode scanning via browser camera
- Auto product info from Open Food Facts (3M+ products)
- Real-time stats: total, active, expiring soon, expired
- Product detail page with inline editing
- Notification history per product
- Email alerts at 7d, 3d, and expiry day

---

## Design System — Kronix

All UI follows the Kronix design language:

| Token | Value |
|---|---|
| Background base | `#0e120d` |
| Brand primary (lime) | `#c8f53a` |
| Text primary | `#f0f4e8` |
| Display font | Syne 800 |
| Body font | DM Sans |
| CTA border radius | 4px (sharp) |
| Card border radius | 16px |

**Key rules:** Lime is precious — use it only on CTAs, eyebrow labels, italic accents, and icon fills. Italic accent word on every major heading. Hover always earns a lime glow (`box-shadow: 0 0 24px rgba(200,245,58,.18)`).

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account, returns JWT |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/auth/me` | Get current user |

### Products (JWT required)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | All user products |
| POST | `/api/products` | Create product |
| GET | `/api/products/:id` | Single product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/api/products/stats/summary` | Stats counts |

### Barcode
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/barcode/:barcode` | Lookup Open Food Facts |

---

## Notification Logic

The cron job runs daily at **8:00 AM UTC**:

```
daysLeft <= 7  AND sevenDays not sent  → send 7-day email
daysLeft <= 3  AND threeDays not sent  → send 3-day email
daysLeft <= 0  AND expired not sent    → send expired email
```

Status is also auto-updated: `active` → `expiring_soon` → `expired`.

---

## License

MIT
