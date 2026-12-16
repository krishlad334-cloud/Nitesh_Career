# Nitesh Malviya — Personal Branding & Portfolio Platform

A full-stack personal branding, portfolio, and content management platform built for **Nitesh Malviya** (Accounting & Finance Professional, ~13+ years of experience).

---

## Technology Stack

### Frontend (`frontend/`)
- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (scroll reveals & transitions)
- **Lucide React** (icons)
- **React Hook Form** + **Zod** (form validation)
- **Axios** (API client with HTTP-only cookie credentials)
- **Tiptap** (Rich Text Blog Editor)
- **Recharts** (Admin Analytics charts)
- **Sonner** (toast notifications)
- **jsPDF** (dynamic PDF resume generation fallback from verified records)

### Backend (`backend/`)
- **Node.js** + **Express.js** + **TypeScript**
- **MongoDB Atlas** + **Mongoose ODM** (21 collections)
- **JWT Authentication** via HTTP-only secure cookies + **bcryptjs** password hashing
- **Helmet**, **CORS**, **Express Rate Limit**, **Zod** request validation
- **Multer** + **Cloudinary** for image & PDF uploads (with local `/uploads` fallback in `development` when Cloudinary keys are omitted)
- **node-cron** scheduler for automated publishing of scheduled blog articles

---

## Project Structure

```text
c:\Nitesh malviya\
├── frontend/                  # Next.js App Router frontend + Admin Dashboard
│   ├── app/
│   │   ├── (public)/          # 12 mandatory public routes + projects, privacy, terms
│   │   ├── admin/             # Protected Admin Dashboard (22 sidebar modules + login)
│   │   ├── sitemap.ts         # Dynamic XML sitemap
│   │   └── robots.ts          # Robots directives (/admin disallowed)
│   ├── components/            # Modular UI components by section
│   ├── services/              # Typed Axios API service layer
│   ├── lib/                   # API client & SEO/JSON-LD helpers
│   ├── types/                 # Shared TypeScript interfaces
│   └── utils/                 # Formatting, PDF generation & Tiptap renderer
├── backend/                   # Express.js + Mongoose REST API
│   ├── src/
│   │   ├── config/            # Environment validation, MongoDB & Cloudinary config
│   │   ├── constants/         # Roles, upload limits & pagination constants
│   │   ├── models/            # 21 Mongoose schemas
│   │   ├── validators/        # Zod request schemas
│   │   ├── middleware/        # Auth, RBAC, upload, validation & error handling
│   │   ├── services/          # Activity logging, media storage & blog scheduler
│   │   ├── controllers/       # REST route handlers
│   │   ├── routes/            # /api/* Express routers
│   │   └── scripts/seed.ts    # One-time initial admin & demo placeholder seed
├── render.yaml                # Render backend deployment blueprint
└── README.md
```

---

## Setup & Installation

### 1. MongoDB Atlas Setup
1. Create a free or dedicated cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write permissions.
3. Configure Network Access (allow your development IP and Render's outbound IPs or `0.0.0.0/0` with strong credentials).
4. Copy the connection string (`mongodb+srv://...`) for `MONGODB_URI`.

### 2. Environment Configuration

Copy the example environment files and populate your credentials:

#### Backend (`backend/.env`)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.wty297g.mongodb.net/nitesh_portfolio?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-strong-random-secret-at-least-32-chars
FRONTEND_URL=http://localhost:3000
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
ADMIN_EMAIL=admin@niteshmalviya.com
ADMIN_PASSWORD=ReplaceWithStrongPassword!
ADMIN_NAME=Nitesh Malviya
```

#### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Note:** In `NODE_ENV=production`, Cloudinary credentials (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) are required for media uploads. In `NODE_ENV=development`, uploads fall back to `backend/uploads/` if Cloudinary is not yet configured.

### 3. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 4. Seed Initial Admin Account & Demo Placeholders

```bash
cd backend
npm run seed
```

> **Important:** Seeded portfolio items are marked as `[Demo Placeholder]` so you can review the layout and replace or delete them inside `/admin`. Change the initial admin password immediately after first login via **Admin → Admin Account Settings**.

---

## Development & Production Commands

### Development
```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Frontend (http://localhost:3000)
cd frontend
npm run dev
```

### Production Build & Start
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm start
```

---

## Deployment Instructions

### Backend on Render
1. Create a **Web Service** on Render pointing to the repository with **Root Directory** set to `backend` (or import `render.yaml`).
2. **Build Command**: `npm install --include=dev && npm run build`
3. **Start Command**: `npm start`
4. **Health Check Path**: `/api/health`
5. Add environment variables: `NODE_ENV=production`, `PORT=5000`, `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_URL` (your Vercel domain), and Cloudinary keys.
6. Run `npm run seed` once from Render Shell (or locally against the production `MONGODB_URI`) to create the initial admin user.

### Frontend on Vercel
1. Import the project in Vercel with **Root Directory** set to `frontend`.
2. Add environment variables:
   - `NEXT_PUBLIC_API_URL=https://nitesh-portfolio-k3yb.onrender.com/api`
   - `NEXT_PUBLIC_SITE_URL=https://<your-vercel-domain>`
3. Deploy and verify all public pages, `/sitemap.xml`, `/robots.txt`, and `/admin/login`.

---

## Troubleshooting

- **Admin login cookie not persisting in cross-domain production:** Ensure `FRONTEND_URL` on the backend exactly matches your HTTPS Vercel origin (no trailing slash) and `NODE_ENV=production` is set so cookies use `SameSite=None; Secure`.
- **Media uploads failing in production:** Verify `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` are set in Render environment variables.
- **Database connection errors:** Confirm MongoDB Atlas IP Allowlist permits your Render service and `MONGODB_URI` has URL-encoded special characters in the password.
# Nitesh_Portfolio
# Nitesh_Career
