# Expensify — MERN Expense Tracker

Full-stack expense tracker: MongoDB, Express, React (Vite), Node.js. JWT auth, category-wise spend charts, income vs expense summary.

## Features
- Signup/Login with JWT auth (bcrypt password hashing)
- Add / edit / delete income & expense entries
- Category-wise pie chart (Recharts)
- Monthly totals: income, expense, balance
- Per-user data isolation (protected API routes)

## Screenshots
> Add screenshot image files into a `screenshots/` folder in the repo and update the file names below if needed.

![Login page](screenshots/login.png)

![Dashboard](screenshots/dashboard.png)

![Expense form](screenshots/expense-form.png)

## Folder structure
```
expense-tracker-mern/
├── server/    # Express + MongoDB API
└── client/    # React (Vite) + Tailwind frontend
```

## Local setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
```
Edit `.env`:
- `MONGO_URI` — get a free cluster at https://www.mongodb.com/cloud/atlas (or reuse your Neon-style free-tier habit, but this project needs MongoDB, not Postgres)
- `JWT_SECRET` — any long random string

```bash
npm run dev   # starts on http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev   # starts on http://localhost:5173
```

Open http://localhost:5173, register a new account, and start adding entries.

## Deployment (same pattern as your JWT API project)
- **Backend → Render**: New Web Service → connect repo → root dir `server` → build command `npm install` → start command `npm start` → add env vars (`MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`).
- **Database → MongoDB Atlas**: free M0 cluster, whitelist `0.0.0.0/0` (or Render's IPs) under Network Access.
- **Frontend → Vercel/Netlify**: root dir `client` → build command `npm run build` → output dir `dist` → env var `VITE_API_URL=https://your-render-url.onrender.com/api`.
- After backend is live, set `CLIENT_URL` on Render to your deployed frontend URL (for CORS).

## API endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | No | Create account |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/auth/me | Yes | Get current user |
| PUT | /api/auth/budget | Yes | Update monthly budget |
| GET | /api/expenses | Yes | List entries (filters: category, type, from, to) |
| POST | /api/expenses | Yes | Create entry |
| PUT | /api/expenses/:id | Yes | Update entry |
| DELETE | /api/expenses/:id | Yes | Delete entry |
| GET | /api/expenses/summary | Yes | Totals + category breakdown |

## Resume bullet points (ready to use)

- Built a full-stack expense tracker (MERN) with JWT authentication, RESTful API design, and MongoDB aggregation pipelines for real-time spend analytics.
- Designed a protected REST API (Node.js/Express) with role-scoped data access, ensuring users can only read/modify their own records.
- Implemented category-wise expense visualization using Recharts and a responsive Tailwind CSS interface.
