# IIT Academy — Inovate Solution Technology (K.Puthur, Madurai)

Website, live CMS Admin Portal, and admissions enquiry platform for **IIT Academy** (Education Wing of **Inovate Solution Technology**), built with **React (Vite + Tailwind CSS v4)**, **Python Flask**, and **PostgreSQL**.

---

## Brand Color Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Primary Red (`--color-brand`)** | `#D32F2F` | Primary buttons, active tabs, highlights |
| **Dark Red (`--color-brand-dark`)** | `#B71C1C` | Button hover states, crimson gradients |
| **Secondary Yellow (`--color-accent`)** | `#F5B400` | Secondary buttons, borders, hover glow |
| **Dark Gold (`--color-accent-dark`)** | `#D99B00` | Secondary button hover states |
| **Gold Ink (`--color-accent-ink`)** | `#8A5A00` | Accessible dark gold text on light surfaces |
| **Ink Black** | `#111111` | Headings, body emphasis, ink on yellow buttons |

---

## Key Features

### Public Website (Full Scroll Flow)
- **Hero & Programs Marquee** — Bright architectural background (`hero-bg.jpg`), plain-text eyebrow tagline, headline with crimson highlight, dual CTAs (`Explore Courses`, `Admissions`), and continuous horizontal marquee linking every course directly to **IST Learn**.
- **After-Hero Highlights** — 3-pillar summary strip with **`Book Free Demo →`** button wired to the interactive booking modal.
- **Top Trending Courses (`#trending-courses`)** — 7-column quick-scan grid with **21 custom multi-color inline brand logo SVGs**, synced strictly to the saved **Admin → Trending Courses** order and visibility toggle. Each tile opens its matching **IST Learn** course page.
- **Courses (`#courses`)** — Curved panoramic course reel with infinite bidirectional swipe and auto-gliding motion, standardized **`React.js`** title, uniform category tags (`BACKEND`, `ACCOUNTING`, `FRONTEND`, `VLSI`, `CAD`, etc.), **`₹35,000`** / **`12 Weeks`** metadata, and direct click-through to **IST Learn** (`https://lms.inovatesolutiontechnology.in/courses`).
- **Key Features (`#key-features`)** — 6-pillar grid on a light architectural glass backdrop + floating **Upskill CTA** card.
- **Projects (`#projects`)** — **9 domain tabs** (`Full Stack`, `UI/UX Design`, `Mobile App`, `Cloud Computing`, `Digital Marketing`, `Data Analytics`, `Software Testing`, `AI and ML`, `Graphic Design`) displaying the **top 3 real-world projects per domain** (`15` structured projects stored per track in `courseProjects.js`). Clicking any project card opens the **Enquiry modal** pre-tagged with that project.
- **Outcomes (`#outcomes`)** — 4 **rounded expanding photo cards** (*Build*, *Practice*, *Verify*, *Launch*), each with its own architectural glass render and direct section links (`#projects`, `#courses`, `#why-iit`, `#admissions`).
- **Why IIT (`#why-iit`)** — Light warm gradient showcase with **3 overlapping interactive windows** (hover or click to bring forward):
  - **01 · Roadmap:** Step-by-step milestone unlocker.
  - **02 · Live Sandbox & Check:** Live coding hours calculator + HTTP status quick-check quiz + 4-item feature strip.
  - **04 · Timetable:** Interactive `Mon`–`Sat` batch schedule preview.
- **How It Works (`#ai-edge`)** — **6-step auto-sliding interactive banner** (`Choose your course` → `Earn your certificate`) with unique architectural backgrounds per step, bottom-edge animated progress bar synced to viewport entry (`IntersectionObserver`), and click-only tab switching.
- **Testimonials (`#testimonials`)** — Learner stories with filter tabs (`All Stories`, `Written Reviews`, `Instagram Reels`), circular avatars with initials fallback, golden star ratings, and responsive lazy-loaded Instagram Reel embeds with graceful fallback links.
- **Admissions (`#admissions`)** — 2-column split card featuring a crimson orbital frosted-glass skill ring, 3-step admission process, and validated **Talk to Our Advisor** form synced live with Admin Courses.
- **FAQ (`#faq`)** — Categorized accordion (4 categories, collapsed by default) with `Expand all` / `Collapse all` and callback banner.
- **Interactive Modals & Floating Widget:**
  - **Enquiry Modal** — Auto-opens 3 seconds after homepage load (once per visit), clean `+91` 10-digit Indian mobile validation, enterprise placeholders, no noisy asterisk/blur clutter.
  - **Book Free Demo Modal** — Compact no-scroll desktop layout with Indian `+91` validation, live `Current status` options, two distinct preferred dates, time slot, Online/Offline mode toggle, and confirmation summary.
  - **WhatsApp Us Widget** — Single floating bottom-right red/gold button opening an interactive popover message builder launching `https://wa.me/917708697677`.
- **Smart Navigation & Footer** — Clean navbar (`HOME`, `COURSE`, `PROJECTS`, `OUTCOMES`, `WHY IIT`, `ADMISSIONS`, `FAQ`, live scroll-spy, `Sign in` / `Dashboard` / `My Portal`) and 5-column white footer linked to **LinkedIn**, **Instagram**, **WhatsApp**, and **Inovate Solution Technology** (`https://www.inovatesolutiontechnology.in/`).

### Admin Portal (`Sign in` → `?page=admin`)
- **Demo Sign-In Credentials (Local Preview):**

| Role | Email | Password | Opens |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `demo@123` | Admin Control Panel (`Dashboard`) |
| **Student** | `student@gmail.com` | `demo@123` | Student Portal (`My Portal`) |

*(Remove the temporary `DEMO_ACCOUNTS` block in `frontend/src/components/sections/AdminPage.jsx` before going live in production.)*

- **Dedicated `Trending Courses` Tab** — Drag-and-drop reordering, Up/Down arrow buttons, per-course `Trending` / `Hidden` visibility toggle, `Save Order`, and `Reset`, persisting to `localStorage` (`iit_courses`).
- **Clean `Courses` Tab** — Separate Add / Edit / Delete / Restore Defaults management.
- **All CMS Tabs** — `Overview`, `Masterclass`, `Corporate`, `Resources`, `Hero`, `Trending Courses`, `Courses`, `Key Features`, `Projects`, `Outcomes`, `Why IIT`, `AI Edge`, `Careers`, `Partners`, `Admissions`, `FAQ`, `Buttons & Links`, and `Footer & Contact`.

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
│   │   ├── config.py
│   │   ├── extensions.py
│   │   ├── models.py
│   │   ├── seed.py
│   │   └── __init__.py
│   ├── tests/test_api.py        # Pytest suite (6/6 passing)
│   ├── .env.example
│   ├── create_admin.py
│   ├── requirements.txt
│   └── run.py                   # Dev server (port 5000)
├── frontend/
│   ├── public/
│   │   ├── hero-bg.jpg
│   │   ├── enquiry-modal-bg.jpg
│   │   ├── admin-red-bg.jpg
│   │   ├── outcomes-crimson-glass.jpg
│   │   ├── outcomes-practice.jpg
│   │   ├── outcomes-verify.jpg
│   │   ├── outcomes-launch.jpg
│   │   ├── partners/            # partner-01.png .. partner-21.png
│   │   └── projects/hospital-management.jpg
│   ├── src/
│   │   ├── api/client.js
│   │   ├── components/
│   │   │   ├── hero/            # HeroSection.jsx
│   │   │   ├── layout/          # Header.jsx, Footer.jsx
│   │   │   ├── modals/          # EnquiryModal, BookDemoModal, SyllabusModal, SearchModal, AskIITWidget
│   │   │   └── sections/        # AfterHeroBand, TrendingCoursesSection, CurriculumSection,
│   │   │                        # KeyFeaturesSection, ProjectsSection, OutcomesSection,
│   │   │                        # WhyIITSection, AIFluentSection, TestimonialsSection,
│   │   │                        # AdmissionsSection, FAQSection, AdminPage, AdminDashboard,
│   │   │                        # StudentPage, WorkshopsPage, CorporatePage, CoursePage
│   │   ├── context/CurriculumContext.jsx
│   │   ├── data/                # istCourses.js, courseProjects.js, fallbackCurriculum.js
│   │   ├── hooks/useModalFocus.js
│   │   ├── App.jsx
│   │   ├── index.css            # Tailwind v4 theme tokens & animations
│   │   └── main.jsx
│   └── package.json
├── database/init.sql
├── .gitignore
└── README.md
```

---

## Local Development

### 1. Backend (Flask API — `http://127.0.0.1:5000`)

```powershell
cd backend
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe run.py
```

### 2. Frontend (React Vite — `http://localhost:5173`)

```powershell
cd frontend
npm install
npm run dev
```

---

## Testing & Production Build

```powershell
# Backend tests (in-memory SQLite)
cd backend
.\.venv\Scripts\python.exe -m pytest -v

# Frontend production build
cd frontend
npm run build
```

---

## Manager Go-Live Checklist

1. Copy [backend/.env.example](backend/.env.example) to `backend/.env` and configure `SECRET_KEY`, `DATABASE_URL`, `CORS_ORIGINS`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optional SMTP settings.
2. Create the `iit_academy` PostgreSQL database (see `database/init.sql`) and run:
   ```powershell
   cd backend
   .\.venv\Scripts\python.exe -m app.seed
   .\.venv\Scripts\python.exe create_admin.py
   ```
3. Remove the temporary local `DEMO_ACCOUNTS` block in `frontend/src/components/sections/AdminPage.jsx`.
4. Restart the Flask server.
