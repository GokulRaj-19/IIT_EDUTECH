# IIT Academy — Inovate Solution Technology (K.Puthur, Madurai)

Website and admissions enquiry portal for **IIT Academy** (Education Wing of **Inovate Solution Technology**), built with **React (Vite + Tailwind CSS)**, **Python Flask**, and **PostgreSQL**.

---

## Key Features

### Public Website
- **Hero & Programs Marquee** — Tagline, dual CTAs (`Explore Courses`, `Admissions`), and continuous horizontal marquee of all 21 courses.
- **After-Hero Highlights & Demo Strip** — Sharp 3-pillar summary and understated admissions banner.
- **Courses (`#courses`)** — Numbered hairline matrix showcasing 21 courses with expandable list and in-app detail modal.
- **Projects (`#projects`)** — Alternating editorial showcase of real-world software systems with photo frames and detail modals.
- **Outcomes (`#outcomes`)** — Interactive expanding horizontal panels over a light architectural office background.
- **Why IIT (`#why-iit`)** — Clean 2×2 enterprise pillar matrix.
- **Careers (`#careers`)** — Open 3-column overview of target roles and readiness support.
- **Admissions (`#admissions`)** — 2-column split card with 3-step enrollment process and validated **Talk to Our Advisor** form.
- **FAQ (`#faq`)** — Categorized accordion with `Expand all` / `Collapse all` (all collapsed by default) and callback bar.
- **Smart Navigation** — Non-sticky hero navbar at the top, switching to a fixed section-jump navbar with live **scroll-spy** highlighting as you scroll.
- **Dedicated Pages** — `Masterclass / Workshops`, `Corporate`, individual `Course` pages, and `Admin Portal` (`?page=admin`).
- **Validated Enquiry Modal** — Live `onBlur` validation, phone sanitization, all 21 courses in the dropdown, and zero auto-selected defaults.

### Admin Control Panel (`Login` → `?page=admin`)
- Session-based admin login (`HttpOnly`, `SameSite=Lax` cookie, rate-limited at `10/min`).
- KPI summary bar (`Total`, `New`, `Contacted`, `Enrolled`).
- Searchable & status-filterable enquiries table.
- Side drawer to inspect details, update status (`new` | `contacted` | `enrolled` | `closed`), save private follow-up notes, or delete spam.
- One-click **CSV Export** for filtered enquiries.
- Built-in **Preview Mode (Sample Data)** to review the full dashboard before connecting PostgreSQL.
- Config-gated **SMTP Email Notification** hook (`backend/app/services/mailer.py`) that activates automatically when SMTP credentials are added to `backend/.env`.

---

## Project Structure

```text
IIT_EDU/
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
│   │   └── test_api.py          # Pytest suite (runs on in-memory SQLite)
│   ├── .env.example             # Environment variable template
│   ├── create_admin.py          # Creates/updates admin login from .env
│   ├── requirements.txt
│   └── run.py                   # Dev server entrypoint (port 5000)
├── frontend/
│   ├── public/
│   │   ├── projects/            # Project preview photos
│   │   └── outcomes-bg.jpg      # Background image for Outcomes & Admissions
│   ├── src/
│   │   ├── api/client.js        # Fetch helpers + admin API client
│   │   ├── components/
│   │   │   ├── hero/            # HeroSection.jsx
│   │   │   ├── layout/          # Header.jsx, Footer.jsx
│   │   │   ├── modals/          # EnquiryModal, SyllabusModal, SearchModal, AskIITWidget
│   │   │   └── sections/        # Curriculum, Projects, Outcomes, WhyIIT, Careers, Admissions, FAQ, AdminPage, Workshops, Corporate, CoursePage
│   │   ├── context/             # CurriculumContext.jsx (routing & state)
│   │   ├── data/                # istCourses.js, fallbackCurriculum.js
│   │   ├── App.jsx
│   │   ├── index.css            # Tailwind v4 theme tokens & marquee animation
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

The frontend uses built-in fallback curriculum data so all public pages and the Admin Dashboard **Preview Mode** work immediately even before PostgreSQL is connected.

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

3. Restart the Flask server. Form submissions will now persist to PostgreSQL, email notifications will fire automatically (if SMTP is filled in), and admins can sign in via the navbar **`Login`** button.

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

### Backend Tests (no live PostgreSQL required — uses in-memory SQLite)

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

## Adding Project Photos

Drop real project screenshots into `frontend/public/projects/` and reference them in `PROJECTS` inside `frontend/src/components/sections/ProjectsSection.jsx`. Currently populated images:
- `frontend/public/projects/hospital-management.jpg`
- `frontend/public/projects/student-activity.jpg`
