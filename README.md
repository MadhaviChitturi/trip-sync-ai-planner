# Travel Compass — AI Travel Intelligence Planner

> **Plan Less. Travel More.**
> A luxury travel-tech product blending cinematic motion aesthetics, real-time Google Maps telemetry, AI itinerary synthesis, and budget tracking.

---

## 🧭 Executive Overview

**Travel Compass** is an enterprise-grade travel intelligence platform designed to replace fragmented spreadsheets, generic blogs, and disorganized bookmark folders. Voyagers input their desires, constraints, and tastes through an 8-step cinematic onboarding wizard, and the AI synthesis engine crafts a tailored, day-by-day travel dossier complete with verified waypoints, transit corridor pacing, and real-time budget telemetry.

---

## ✨ Flagship Capabilities

### 1. 8-Step Intelligent Wizard (`/trips/new`)
- **Cinematic Pacing**: Multi-step flow gathering destination, dates, party dynamics, budget allocation, pacing style, and dietary requirements.
- **Micro-Animations & Visual Feedback**: Smooth glassmorphic transitions and dynamic budget meter feedback.
- **Flight Departure Simulation**: Real-time flight departure simulator with telemetry coordinates and pulsing radar during itinerary generation.

### 2. Google Maps & Geocoding Verification Engine (`lib/maps/geocoding.ts`)
- **Strict Verification Integrity (Rule 20 Compliance)**:
  - If geocoding fails or a venue cannot be resolved: `latitude = null`, `longitude = null`, badge = `Address Unverified`.
  - **Zero Fabrication**: Coordinates are *never* hallucinated or guessed.
- **Dual-Mode Interactive Visualizer (`components/maps/GoogleMapView.tsx`)**:
  - Dynamically boots the official Google Maps JavaScript API when `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is present.
  - Automatically falls back to a bespoke, luxury dark-vector route visualizer with interactive SVG pins, curved transit corridors, and active waypoint inspection.

### 3. Voyage Vault & Dashboard (`/trips`)
- **Real-Time Financial Analytics**: Cumulative spending totals, average daily allowance, and total days curated across all departures.
- **Search & Quick Filters**: Search through saved dossiers by destination keyword or status.

### 4. Interactive Dossier & Natural Language Re-Planning (`/trips/[id]`)
- **Day-by-Day Timelines**: Detailed breakdown of morning, afternoon, and evening activities with cost tracking and transit notes.
- **In-Dossier AI Assistant**: Natural language modifications (e.g., *"Swap Day 2 afternoon tea for an artisanal ceramics workshop"*).
- **Printable Dossier & JSON Export**: One-click export for offline travel.

### 5. Dual-Mode Resilient Repository (`lib/db/trip-repository.ts`)
- Automatically probes PostgreSQL via Prisma 6.4.1.
- If PostgreSQL is unconfigured or offline, seamlessly switches to high-speed file storage (`.storage/trips.json`), guaranteeing zero development downtime.

### 6. Authentication & Session Architecture (`lib/auth.ts`)
- Powered by NextAuth with JWT strategy and session persistence.
- **VIP Guest Voyager Access**: Instant 1-click preview access for evaluation without mandatory OAuth credentials.
- Optional OAuth providers for Google and GitHub.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router, Server Actions) |
| **Language** | TypeScript 5 (Strict Mode) |
| **Styling** | Tailwind CSS, Custom HSL Tokens, Glassmorphism, CSS Grid |
| **Motion** | Framer Motion & CSS keyframe animations |
| **AI Engine** | Google Gemini 2.5 Flash via `@google/genai` |
| **Maps** | Google Maps JavaScript API + Google Geocoding API |
| **Database** | Prisma ORM 6.4.1 (PostgreSQL + Local Fallback) |
| **Auth** | NextAuth.js v4 (Credentials + OAuth) |
| **Validation** | Zod v3 schemas + React Hook Form |
| **Testing** | TSX automated test suite |

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/MadhaviChitturi/ai-travel-intelligence-planner.git
cd ai-travel-intelligence-planner
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Set your keys:
```env
# Database (Optional for local testing — falls back automatically to local store)
DATABASE_URL="postgresql://user:password@host:5432/travel_compass?sslmode=require"

# AI Synthesis Engine
GEMINI_API_KEY="your-gemini-api-key"
GEMINI_MODEL="gemini-3.6-flash"

# Spatial Intelligence & Geocoding
# Powered by Leaflet + OpenStreetMap (CartoDB Dark Matter) & Nominatim API
# ZERO API KEYS REQUIRED — 100% Free & Open-Source

# Authentication
AUTH_SECRET="your-secure-random-secret"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Automated Verification Suite

Run the 5-suite verification test:
```bash
npm test
```
The test suite validates:
1. **Zod Contracts**: Boundary checks for destinations, dates, and budget minimums.
2. **Geocoding Integrity**: Rule 20 compliance (null coordinates for unverified venues).
3. **Budget Engine**: Activity cost sums and daily budget allocations.
4. **AI Output Schema**: Structured JSON parser resilience.
5. **Dual-Mode Repository**: Creation, retrieval, query, and deletion operations.

---

## 📦 Production Build & Deployment

### Build Verification
```bash
npm run build
```

### Deploy to Vercel
1. Push your repository to GitHub.
2. Import project into [Vercel](https://vercel.com).
3. Add the Environment Variables (`GEMINI_API_KEY`, `DATABASE_URL`, `NEXTAUTH_SECRET`, etc.).
4. Click **Deploy**.

---

## 📜 License
MIT License. Built with precision by the Travel Compass Engineering Team.
