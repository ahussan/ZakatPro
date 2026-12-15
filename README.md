# ZakatPro — Islamic Zakat Calculator & Multi-Year Wealth Tracker

A modern, authentic Islamic Zakat calculation application with user authentication, multi-year cloud saving, live Nisab thresholds (Gold & Silver), gold/silver weight tools, multi-currency support, and clean export/print reports.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Prisma ORM** for 100% free-tier deployment on **Vercel** with **Neon / Supabase / Vercel Postgres**.

---

## ✨ Key Features

1. **User Authentication & Cloud Storage**:
   - Create a free account or sign in with email and password.
   - Save your calculations year-by-year (e.g. 2026, 2025, 2024...).
   - Load past year baselines into the calculator with one click.
   - Maintain a permanent historical record of Zakat paid and wealth growth.

2. **Authentic Islamic Calculation Engine**:
   - **Nisab Threshold**: Toggle between **Silver Standard (595g)** (scholarly preferred) and **Gold Standard (85g)** with live market rate adjustment.
   - **Zakat Rate**: 2.5% on net zakatable wealth held for one lunar year (Hawl).
   - **Eligibility Status**: Instant badge showing whether your net worth meets or falls below Nisab.

3. **Gold & Silver Weight Calculator Helper**:
   - Calculate pure metal value from weight in **Grams**, **Tolas**, or **Troy Ounces** across 24K, 22K, 21K, and 18K purities and inject directly into your assets.

4. **Multi-Currency Support**:
   - Supports USD ($), EUR (€), GBP (£), INR (₹), AED (د.إ), SAR (﷼), CAD ($), AUD ($), PKR (₨), BDT (৳), MYR (RM), SGD ($), IDR (Rp), TRY (₺), QAR (QR), KWD (KD).

5. **Print & PDF Friendly Summary**:
   - Clean printable report layout for your personal records or tax/charity documentation.

6. **Educational Jurisprudence Guide**:
   - Complete reference on Hawl, Nisab rules, zakatable vs. exempt assets, and the 8 Qur'anic recipient categories (Surah At-Tawbah 9:60).

---

## 🛠️ Tech Stack (100% Free Tier)

- **Framework**: Next.js 15 (App Router, Server Actions & API Routes)
- **Database ORM**: Prisma ORM v6
- **Database**: PostgreSQL (Free on [Neon.tech](https://neon.tech), [Supabase](https://supabase.com), or Vercel Postgres)
- **Authentication**: JWT with `jose` & password hashing with `bcryptjs`
- **Styling & UI**: Tailwind CSS v4 & Lucide React Icons
- **Hosting**: [Vercel](https://vercel.com) (Hobby / Free Plan)

---

## 🚀 Free Tier Database & Deployment Setup

### Step 1: Get a Free PostgreSQL Database (Takes 1 minute)

Choose any free PostgreSQL provider:

#### Option A: Neon.tech (Recommended — 100% Free Serverless Postgres)
1. Go to [Neon.tech](https://neon.tech) and sign up for free.
2. Click **Create Project** (e.g. `zakat-db`).
3. Copy your Connection String (`postgresql://neondb_owner:password@ep-...neon.tech/neondb?sslmode=require`).

#### Option B: Supabase (100% Free PostgreSQL)
1. Go to [Supabase.com](https://supabase.com) and create a free project.
2. In Project Settings → Database, copy the **URI** connection string.

---

### Step 2: Local Development Setup

1. Clone or open this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set your environment variables in `.env`:
   ```env
   DATABASE_URL="your_neon_or_supabase_postgres_connection_string"
   JWT_SECRET="your_custom_jwt_secret_key"
   ```
4. Push the schema to your database:
   ```bash
   npm run db:push
   ```
5. Start development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

### Step 3: Deploy to Vercel (100% Free)

1. Push your repository to **GitHub**.
2. Go to [Vercel Dashboard](https://vercel.com/new) and click **Import Project**.
3. In **Environment Variables**, add:
   - `DATABASE_URL`: Your Neon/Supabase PostgreSQL connection string.
   - `JWT_SECRET`: A secure random secret string.
4. Click **Deploy**!
   - Prisma Client generation is automatically handled via the `postinstall` script (`prisma generate`).
   - Your site is live on a fast, global edge CDN at `your-app.vercel.app`.

---

## 📁 Project Structure

```
├── prisma/
│   └── schema.prisma            # Prisma database models (User, ZakatCalculation)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/            # /api/auth/login, register, logout, me
│   │   │   └── calculations/    # /api/calculations (CRUD for yearly calculations)
│   │   ├── components/
│   │   │   ├── Navbar.tsx       # Brand header, currency switch, user session
│   │   │   ├── Header.tsx       # Spiritual Quranic verse and subtitle
│   │   │   ├── NisabCalculatorCard.tsx # Nisab threshold and gold/silver rates
│   │   │   ├── FinanceSection.tsx      # Interactive Assets & Liabilities cards
│   │   │   ├── CalculationSummary.tsx  # Total Zakat assessment and actions
│   │   │   ├── YearSelectorBar.tsx     # Year & Hijri selector and notes
│   │   │   ├── YearlyHistoryView.tsx   # Multi-year archive and metrics
│   │   │   ├── GoldSilverModal.tsx     # Grams/tola weight calculation tool
│   │   │   ├── AuthModal.tsx           # Login / Register modal
│   │   │   └── ZakatGuideModal.tsx     # Fiqh rules & 8 categories guide
│   │   ├── globals.css          # Tailwind CSS and print stylesheet
│   │   ├── layout.tsx           # Root metadata and font configuration
│   │   └── page.tsx             # Main client orchestration page
│   ├── lib/
│   │   ├── auth.ts              # JWT creation, verification, password hashing
│   │   ├── constants.ts         # Currency rates, default categories, Nisab grams
│   │   └── prisma.ts            # Singleton Prisma client instance
│   └── types/
│       └── zakat.ts             # TypeScript interfaces
```

---

## 📜 License
MIT License. Free and open for everyone to use and benefit from.
