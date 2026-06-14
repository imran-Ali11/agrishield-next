# AgriShield — Scalable Next.js 14 Web Application

> Smart Today, Secure Tomorrow — Rebuilt from JSP/Servlet/MySQL into a production-ready Next.js 14 full-stack platform.

## What Changed (Legacy to Scalable)

| Aspect | Before (JSP/Servlet) | After (Next.js 14) |
|---|---|---|
| Language | Java | TypeScript (end-to-end) |
| Frontend | JSP templates + inline CSS | React components + Tailwind CSS |
| Backend | Java Servlets on Tomcat | Next.js API Routes (Node.js) |
| Database ORM | Raw JDBC + SQL strings | Prisma ORM (type-safe, migrations) |
| Database | MySQL only | Any SQL via Prisma (PostgreSQL recommended) |
| Auth | Session cookies + plain text passwords | NextAuth.js JWT + bcrypt hashing |
| Caching | None | HTTP cache headers + Next.js ISR |
| Search | None | Live debounced crop search |
| Deployment | WAR to Tomcat | Vercel / Docker / any Node host |
| Security | Plain text passwords | bcrypt 12 rounds, CSRF, JWT |

## Project Structure

```
agrishield-next/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth JWT handler
│   │   ├── crops/                # Crops API (cached, searchable)
│   │   ├── register/             # Registration API (bcrypt)
│   │   ├── weather/              # Weather proxy (geo + Open-Meteo)
│   │   └── voice-query/          # Voice query logging
│   ├── dashboard/                # Protected dashboard (SSR)
│   ├── crops/                    # Crops listing (CSR + search)
│   ├── login/                    # Login page
│   ├── register/                 # Registration page
│   ├── layout.tsx                # Root layout + providers
│   └── page.tsx                  # Landing page
├── components/
│   ├── layout/Navbar.tsx
│   ├── dashboard/WeatherWidget.tsx
│   ├── dashboard/VoiceAssistant.tsx
│   └── crops/CropCard.tsx
├── lib/
│   ├── auth.ts                   # NextAuth config
│   ├── prisma.ts                 # Prisma singleton
│   ├── weather.ts                # Weather utilities
│   └── voice-kb.ts               # Voice knowledge base
├── prisma/
│   ├── schema.prisma             # Full database schema
│   └── seed.ts                   # 12 crops + demo data seed
├── types/index.ts
├── middleware.ts                 # Auth route protection
└── .env.example
```

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your PostgreSQL URL and NextAuth secret
```

### 3. Setup Database
```bash
npm run db:push       # Push schema
npm run db:generate   # Generate Prisma client
npm run db:seed       # Seed 12 crops + sample data
```

### 4. Run
```bash
npm run dev
```

Open http://localhost:3000
Demo: ali@example.com / ali12345

## Database Commands
```bash
npm run db:migrate    # Production migrations
npm run db:push       # Development schema push
npm run db:seed       # Seed all data
npm run db:studio     # Visual DB browser
npm run db:generate   # Re-generate after schema changes
```

## Deploy to Vercel
```bash
vercel deploy
# Set DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL in Vercel dashboard
```

## API Reference

| Endpoint | Method | Auth | Description |
|---|---|---|---|
| /api/register | POST | Public | Register new farmer |
| /api/auth/[...nextauth] | GET/POST | Public | Login/logout/session |
| /api/crops | GET | Public | List crops (searchable, cached 1hr) |
| /api/weather | GET | Public | Weather by lat/lon (cached 10min) |
| /api/voice-query | POST | Required | Log voice interaction |

## Scalability Features

- ISR caching — Crops API cached at edge, revalidated hourly
- Connection pooling — Prisma singleton prevents connection exhaustion
- Debounced search — 300ms debounce prevents API flooding
- Full TypeScript — Type safety from database to UI
- Offline fallback — Demo weather data when API unavailable
- bcrypt auth — 12-round hashing, JWT sessions, CSRF protection

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database ORM | Prisma |
| Database | PostgreSQL |
| Auth | NextAuth.js v5 (JWT) |
| Password | bcryptjs |
| Icons | Lucide React |
| Weather API | Open-Meteo (free) |
| Voice API | Web Speech API (browser) |
| Deployment | Vercel / Docker |
