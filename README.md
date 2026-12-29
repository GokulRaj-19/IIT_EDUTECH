# IIT Academy — Inovate Solution Technology (K.Puthur, Madurai)

Website, live CMS Admin Portal, and admissions enquiry platform for **IIT Academy** (Education Wing of **Inovate Solution Technology**), built with **React (Vite + Tailwind CSS v4)**, **Python Flask**, and **PostgreSQL**.

---

## Key Features

### Public Website (Full Scroll Flow)
- **Hero & Programs Marquee** — Eyebrow tagline, headline with crimson highlight, dual CTAs (`Explore Courses`, `Admissions`), and continuous horizontal marquee synced live with the 21 courses.
- **After-Hero Highlights** — Crisp 3-pillar summary strip directly below the hero.
- **Top Trending Courses (`#trending-courses`)** — 7-column quick-scan grid with **21 custom multi-color inline brand logo SVGs** (zero external CDN dependency), synced live with Admin Courses.
- **Courses (`#courses`)** — Varde-inspired **curved panoramic course reel** with infinite bidirectional swipe (trackpad, touch, or mouse drag) plus smooth auto-gliding motion and in-app Course Details modal.
- **Key Features (`#key-features`)** — 6-pillar grid (*Expert Trainers*, *Real-Time Projects*, *IST Certification*, *Affordable Fees*, *Flexible Learning*, *Career Support*) on a light architectural glass backdrop + floating **Upskill CTA** card.
- **Projects (`#projects`)** — Tight **50 / 50 editorial spotlight diptych** with framed preview image, floating white card over crimson glass, inline **`←` / `01 / 05` / `→`** switcher, and architecture details modal.
- **Outcomes (`#outcomes`)** — 4 **rounded expanding photo cards** (*Build*, *Practice*, *Verify*, *Launch*), each with its own unique matte-white & crimson architectural glass render and direct section navigation links (`#projects`, `#courses`, `#why-iit`, `#careers`).
- **Why IIT (`#why-iit`)** — Compact **Asymmetric Bento Grid** featuring workflow pipeline stages, crimson glass build terminal strip, verification checklist, and mentor feedback cards.
- **Modern Engineering Edge / AI Edge (`#ai-edge`)** — Deep crimson glass band with 4 crisp white feature cards and a continuous **Tools you’ll learn with us** marquee (does not pause on hover).
- **Careers (`#careers`)** — Interactive **stacked 3D isometric layers** (*Full Stack*, *Backend & Cloud*, *Data & AI*, *UI/UX*, *Mobile*, *QA*) with editable focus skill chips, matching course links, and spotlight CTA.
- **Our Patrons & Partners (`#partners`)** — Crisp 7×3 logo grid displaying **21 organisations associated with IST** (with support for adding new partners via WebP upload).
- **Admissions (`#admissions`)** — 2-column split card featuring a **crimson orbital frosted-glass skill ring**, 3-step admission process, and validated **Talk to Our Advisor** form synced live with Admin Courses.
- **FAQ (`#faq`)** — Categorized accordion (4 categories, all collapsed by default) with `Expand all` / `Collapse all` and callback banner.
- **Smart Navigation & Footer** — Dynamic navbar (`HOME` link appears on sub-pages, live **scroll-spy** highlighting, **`Sign in` → `Dashboard` / `My Portal`** state switching) and 5-column white footer synced with Admin Contact Info.
- **Dedicated Pages & Modals** — `Masterclass / Workshops`, `Corporate`, individual `Course` pages, `Sign in` / `Admin Portal` (`?page=admin`), `Ask IIT` widget, and validated `EnquiryModal`.

### Admin Portal (`Sign in` → `?page=admin`)
- **Unified Sign-In Screen** — Clean single-column enterprise sign-in (`HttpOnly`, `SameSite=Lax` cookie session via Flask backend, rate-limited at `10/min`).
### Demo Sign-In Credentials (Local Preview)

| Role | Email | Password | Opens |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `demo@123` | Admin Control Panel (`Dashboard`) |
| **Student** | `student@gmail.com` | `demo@123` | Student Portal (`My Portal`) |

*(Used automatically when PostgreSQL is not yet connected. Remove the temporary `DEMO_ACCOUNTS` block in `frontend/src/components/sections/AdminPage.jsx` before going live in production.)*
- **Full-Screen Light/Crimson Admin Shell** — Deep crimson architectural glass sidebar with all **12 homepage section tabs** in exact scroll order plus a central **`Buttons & Links`** manager:
  - `Overview`, `Masterclass`, `Corporate`, `Resources`
  - `Hero`, `Courses` *(Add / Edit / Delete)*, `Key Features`, `Projects` *(5 slots, strict `1280×720 .webp`)*, `Outcomes`, `Why IIT` *(Bento visuals editable)*, `AI Edge` *(icon selector + tools marquee)*, `Careers` *(isometric color/icon/skills/courses)*, `Partners` *(add extra partners + strict `.webp` logo upload)*, `Admissions` *(orbital tooltips, phone prefix, status options)*, `FAQ`, **`Buttons & Links`**, and `Footer & Contact` *(column headings, socials, copyright — no timing line)*.
- **Consistent Editing UX** — Uppercase fields auto-format, non-course list slots use **Clear / Undo / Restore Defaults**, and changes persist cleanly via `localStorage` until connected to PostgreSQL.
- **Optional SMTP Email Notifier** (`backend/app/services/mailer.py`) — Activates automatically when SMTP credentials are added to `backend/.env`.

---

## Project Structure

```text
IIT_EDUTECH/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── health.py        # GET /api/health
│   │   │   ├── curriculum.py    # GET /api/tracks, /api/search
│   │   │   ├── inquiries.py     # POST /api/inquiries, protected GET /api/inquiries
│   │   │   └── admin.py         # Admin auth, CRUD, stats, CSV export
│   │   ├── services/
│   │   │   └── mailer.py        # Optional SMTP enquiry email notifier
│   │   ├── config.py            # Environment-based configuration
│   │   ├── extensions.py        # SQLAlchemy, Flask-Migrate, Flask-Limiter
│   │   ├── models.py            # Track, TrackLevel, Module, Inquiry, AdminUser
│   │   ├── seed.py              # Idempotent curriculum seed script
│   │   └── __init__.py          # Flask app factory (create_app)
│   ├── tests/
│   │   └── test_api.py          # Pytest suite (6/6 passing on in-memory SQLite)
│   ├── .env.example             # Environment variable template
│   ├── create_admin.py          # Creates/updates admin login from .env
│   ├── requirements.txt
│   └── run.py                   # Dev server entrypoint (port 5000)
├── frontend/
│   ├── public/
│   │   ├── admin-red-bg.jpg             # Deep crimson architectural glass background
│   │   ├── outcomes-crimson-glass.jpg   # Outcomes 01 Build & Courses reel
│   │   ├── outcomes-practice.jpg        # Outcomes 02 Practice & Key Features backdrop
│   │   ├── outcomes-verify.jpg          # Outcomes 03 Verify
│   │   ├── outcomes-launch.jpg          # Outcomes 04 Launch
│   │   ├── partners/                    # partner-01.png .. partner-21.png
│   │   └── projects/
│   │       └── hospital-management.jpg  # Default project preview image
│   ├── src/
│   │   ├── api/client.js        # Fetch helpers + admin API client
│   │   ├── components/
│   │   │   ├── hero/            # HeroSection.jsx
│   │   │   ├── layout/          # Header.jsx, Footer.jsx
│   │   │   ├── modals/          # EnquiryModal, SyllabusModal, SearchModal, AskIITWidget
│   │   │   └── sections/        # AfterHeroBand, TrendingCoursesSection, CurriculumSection,
│   │   │                        # KeyFeaturesSection, ProjectsSection, OutcomesSection,
│   │   │                        # WhyIITSection, AIFluentSection, CareersSection,
│   │   │                        # PartnersSection, AdmissionsSection, FAQSection,
│   │   │                        # AdminPage, AdminDashboard, StudentPage,
│   │   │                        # WorkshopsPage, CorporatePage, CoursePage
│   │   ├── context/             # CurriculumContext.jsx (live CMS state & routing)
│   │   ├── data/                # istCourses.js, fallbackCurriculum.js
│   │   ├── hooks/               # useModalFocus.js
│   │   ├── App.jsx
│   │   ├── index.css            # Tailwind v4 theme tokens & marquee animations
│   │   └── main.jsx
│   └── package.json
├── database/
│   └── init.sql                 # PostgreSQL initialization script
├── .gitignore
└── README.md
```

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4, `lucide-react`
- **Backend:** Python 3.12, Flask, Flask-CORS, Flask-SQLAlchemy, Flask-Migrate, Flask-Limiter, `pg8000`, `python-dotenv`, `pytest`
- **Database:** PostgreSQL (`iit_academy`)

---

## Local Development

### 1. Backend (Flask API — `http://127.0.0.1:5000`)

```powershell
cd backend
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe run.py
```

*(On Windows, use `python -m pip` instead of `pip.exe` and the pure-Python `pg8000` driver in `DATABASE_URL`.)*

### 2. Frontend (React Vite — `http://localhost:5173`)

```powershell
cd frontend
npm install
npm run dev
```

The frontend runs smoothly with built-in fallback data and `localStorage` persistence even before PostgreSQL is connected.

---

## Manager Go-Live Checklist (Database, Admin & Email)

1. Copy [backend/.env.example](backend/.env.example) to `backend/.env` and fill in the real values:

```env
FLASK_ENV=production
SECRET_KEY=<generate-a-strong-random-secret>
DATABASE_URL=postgresql+pg8000://postgres:<YOUR_PASSWORD>@localhost:5432/iit_academy
CORS_ORIGINS=https://your-domain.com

# Initial admin account
ADMIN_EMAIL=admin@your-domain.com
ADMIN_PASSWORD=<strong-admin-password>

# Optional SMTP email notifications for every new enquiry (leave blank to disable)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=admissions@your-domain.com
SMTP_PASSWORD=<app-password>
SMTP_USE_TLS=true
ENQUIRY_NOTIFY_EMAIL=admissions@your-domain.com
```

2. Ensure the `iit_academy` PostgreSQL database exists (see `database/init.sql`), then run:

```powershell
cd backend
.\.venv\Scripts\python.exe -m app.seed
.\.venv\Scripts\python.exe create_admin.py
```

3. Remove the temporary local `DEMO_ACCOUNTS` fallback in `frontend/src/components/sections/AdminPage.jsx` once real PostgreSQL auth is active.
4. Restart the Flask server. Form submissions will persist to PostgreSQL and trigger SMTP notifications automatically if configured.

---

## API Reference

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server health check |
| `GET` | `/api/tracks` | Public | List seeded tracks and levels |
| `GET` | `/api/search?q=...` | Public | Search curriculum modules/topics |
| `POST` | `/api/inquiries` | Public (`20/hr`) | Submit enquiry or callback request |
| `POST` | `/api/admin/login` | Public (`10/min`) | Start admin session (`HttpOnly` cookie) |
| `POST` | `/api/admin/logout` | Public | Clear admin session |
| `GET` | `/api/admin/me` | Admin | Check current authenticated admin |
| `GET` | `/api/inquiries` | Admin | List recent enquiries |
| `GET` | `/api/admin/inquiries` | Admin | Filter (`status`, `q`), list & get summary counts |
| `PATCH` | `/api/admin/inquiries/<id>` | Admin | Update `status` and `admin_notes` |
| `DELETE` | `/api/admin/inquiries/<id>` | Admin | Delete an enquiry |
| `GET` | `/api/admin/inquiries/export` | Admin | Download filtered enquiries as CSV |

---

## Testing & Production Build

### Backend Tests (in-memory SQLite — no live PostgreSQL required)

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```

### Frontend Production Build

```powershell
cd frontend
npm run build
```

---

## Media & Asset Guidelines

- **Project Previews:** Upload **WebP (`.webp`)**, **`1280×720 px`**, max **`2 MB`** via **Dashboard → Projects**.
- **Partner Logos:** Upload **WebP (`.webp`)**, max **`1 MB`**, transparent or white background recommended via **Dashboard → Partners**.
