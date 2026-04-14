# 👨‍👩‍👧‍👦 Family Organizer

A funky, real-time family organizer app with shared calendar, chore tracker, shopping list, and family chat.

Built with **Next.js 14**, **Supabase** (realtime database), and deployed on **Vercel**.

---

## ✨ Features

- 📅 **Shared Calendar** — Color-coded events per family member
- ✅ **Chore Tracker** — Assign tasks with due dates and status tracking
- 🛒 **Shopping List** — Grouped by aisle, with progress bar
- 💬 **Family Chat** — Real-time messaging between members
- 🔔 **Push Notifications** — Configurable alerts for chores, shopping, and chat
- ⚡ **Real-time Sync** — Supabase Realtime so changes appear instantly

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/family-organizer.git
cd family-organizer
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Choose a name, set a DB password, pick a region
3. Once ready, go to **SQL Editor** → paste the contents of `supabase/migrations/001_initial_schema.sql` → click **Run**
4. Go to **Settings → API** and copy your:
   - `Project URL`
   - `anon / public` key

### 3. Configure Environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and paste your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app works immediately in **demo mode** with local state. Once your `.env.local` is configured, it connects to Supabase for persistent, real-time data.

---

## 🌐 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → select your repo
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**

Every push to `main` auto-deploys.

---

## 📁 Project Structure

```
family-organizer/
├── app/
│   ├── globals.css          # Fonts, animations, base styles
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main app (all 5 tabs)
├── lib/
│   ├── supabase.ts          # Supabase client
│   ├── database.types.ts    # TypeScript types for all tables
│   └── hooks.ts             # Realtime data hooks
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql  # Full DB schema + seed data
├── .env.local.example       # Template for env vars
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔌 Connecting Supabase Realtime

The app ships in **demo mode** (in-memory state). To switch to Supabase realtime:

1. Import the hook in `page.tsx`:
   ```tsx
   import { useRealtimeTable } from "@/lib/hooks";
   ```

2. Replace the `useState` calls with `useRealtimeTable`:
   ```tsx
   // Before (demo mode):
   const [chores, setChores] = useState(INITIAL_CHORES);

   // After (Supabase realtime):
   const { data: chores, insert, update, remove } = useRealtimeTable("chores");
   ```

3. Update add/edit/delete handlers to use `insert()`, `update()`, and `remove()` instead of `setChores()`.

---

## 🛠 Customisation

- **Add family members**: Edit the `FAMILY_MEMBERS` array in `page.tsx` and add rows to the `members` table in Supabase
- **Change colours/theme**: Edit the colour constants and gradient values in the style objects
- **Add aisles**: Edit the `AISLES` array
- **Push notifications**: Add Supabase Edge Functions with a service like OneSignal or Firebase Cloud Messaging

---

## 📄 License

MIT — use it however you like.
