# EventForge v2 — Event Management (Dark Mode + Motion + shadcn-style UI)
Fresh modern UI (teal/purple glass), **dark mode**, **framer-motion** transitions, and **shadcn-style UI components** (local).
No real bank account required — **mock payments only** out of the box.

## Stack
- Frontend: Next.js 14 (App Router) + TailwindCSS + Framer Motion
- UI: local shadcn-style components (Button, Card, Input, Select, Navbar, ThemeToggle)
- Backend: Express + MongoDB + JWT
- Payments: Mock only (ticket issuing works end-to-end)
- Tickets: QR Code gen + verify

---
## Quick Start

### 0) Requirements
- Node 18+
- Docker (for local Mongo) OR use your own Mongo URI

### 1) Start MongoDB
```bash
docker compose up -d
```

### 2) Configure envs (copy examples)

**server/.env**
```
PORT=5001
MONGO_URI=mongodb://localhost:27017/eventforge_v2
JWT_SECRET=change_me_super_secret
BASE_URL=http://localhost:3000
```

**client/.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:5001/api
```

### 3) Install & run
```bash
# API
cd server
npm i
npm run dev

# Web
cd ../client
npm i
npm run dev
```

### 4) Seed demo data
```bash
cd ../server
npm run seed
```
**Accounts**
- Admin → `admin@forge.dev` / `Admin@123`
- Organizer → `org@forge.dev` / `Org@1234`
- Attendee → `attendee@forge.dev` / `Attendee@123`

### 5) Flow to test
- Open http://localhost:3000
- Register or Login
- Organizer → Create Event → shows in Events
- Event detail → choose ticket → **Mock Pay** → ticket issued
- Dashboard → My Tickets (QR visible)
- Tools → Scan → Verify (demo manual verify)

---
