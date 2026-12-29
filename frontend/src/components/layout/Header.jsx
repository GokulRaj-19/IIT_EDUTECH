import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  FileText,
  GraduationCap,
  Info,
  Layers,
  Menu,
  PhoneCall,
  PlaySquare,
  Smartphone,
  X,
} from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const TRACK_ICONS = {
  'full-stack': Code2,
  'data-ai': Cpu,
  'cloud-devops': Layers,
  'mobile-flutter': Smartphone,
};

const SECTION_NAV_ITEMS = [
  { label: 'Course', id: 'courses' },
  { label: 'Projects', id: 'projects' },
  { label: 'Outcomes', id: 'outcomes' },
  { label: 'Why IIT', id: 'why-iit' },
  { label: 'Careers', id: 'careers' },
  { label: 'Admissions', id: 'admissions' },
  { label: 'FAQ', id: 'faq' },
];

export default function Header() {
  const {
    tracks,
    currentUser,
    activePage,
    navigateTo,
    openCoursePage,
    setActiveTrackSlug,
    setIsSearchOpen,
    setIsSyllabusOpen,
    openEnquiryModal,
  } = useCurriculum();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const headerRef = useRef(null);

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolledPastHero(y > 460);

      if (activePage !== 'home') return;

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection(SECTION_NAV_ITEMS[SECTION_NAV_ITEMS.length - 1].id);
        return;
      }

      const triggerY = y + 140;
      let current = 'home';
      for (const item of SECTION_NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= triggerY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [activePage]);

  const showSectionNav = activePage === 'home' && scrolledPastHero;

  useEffect(() => {
    if (!openMenu && !loginOpen) return;
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setLoginOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [openMenu, loginOpen]);

  const handleSelectProgram = (slug) => {
    setOpenMenu(null);
    openCoursePage(slug);
  };

  return (
    <>
      {showSectionNav && <div className="h-[68px]" aria-hidden="true" />}
      <header
        ref={headerRef}
        className={`${
          showSectionNav ? 'fixed top-0 inset-x-0 shadow-sm' : 'relative'
        } z-40 h-[68px] bg-white border-b border-slate-200/90`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        {/* Left: IST Brand Lockup */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            navigateTo('home');
          }}
          className="flex items-center gap-2.5 shrink-0 text-left cursor-pointer"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
              stroke="#111111"
              strokeWidth="2.2"
              fill="#FEF2F2"
            />
            <path d="M18 3V18M18 18L31 10.5M18 18L5 10.5M18 18V33" stroke="#D32F2F" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="3" fill="#D32F2F" />
          </svg>
          <div className="leading-tight">
            <span className="block text-[15px] font-extrabold text-[#111111] tracking-wide uppercase">
              IIT ACADEMY
            </span>
            <span className="block font-mono text-[9px] tracking-[0.16em] uppercase text-brand font-semibold">
              Inovate Solution Tech
            </span>
          </div>
        </button>

        {/* Center: Dynamic Nav (Global at top, Section-Jump when scrolled) */}
        {showSectionNav ? (
          <nav aria-label="Section Navigation" className="hidden lg:flex items-center justify-center gap-5 h-full">
            <button
              type="button"
              onClick={() => {
                setActiveSection('home');
                navigateTo('home');
              }}
              aria-current={activeSection === 'home' ? 'page' : undefined}
              className={`relative h-full inline-flex items-center text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                activeSection === 'home'
                  ? 'text-brand'
                  : 'text-slate-700 hover:text-brand'
              }`}
            >
              <span>Home</span>
              {activeSection === 'home' && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2.5px] bg-brand"
                />
              )}
            </button>
            {SECTION_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative h-full inline-flex items-center text-xs font-semibold tracking-wider uppercase transition-colors ${
                    isActive
                      ? 'text-brand'
                      : 'text-slate-700 hover:text-brand'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-brand"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        ) : (
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center gap-7 h-full"
          onMouseLeave={() => setOpenMenu(null)}
        >
          {activePage !== 'home' && (
            <button
              type="button"
              onMouseEnter={() => setOpenMenu(null)}
              onClick={() => {
                setOpenMenu(null);
                navigateTo('home');
              }}
              className="h-full inline-flex items-center text-xs font-semibold tracking-wider uppercase text-slate-700 hover:text-brand transition-colors cursor-pointer"
            >
              Home
            </button>
          )}
          <button
            type="button"
            aria-expanded={openMenu === 'program'}
            onMouseEnter={() => setOpenMenu('program')}
            onClick={() => setOpenMenu(openMenu === 'program' ? null : 'program')}
            className={`h-full inline-flex items-center gap-1 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              openMenu === 'program' ? 'text-brand' : 'text-slate-700 hover:text-brand'
            }`}
          >
            <span>Program</span>
            {openMenu === 'program' ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={() => {
              setOpenMenu(null);
              navigateTo('workshops');
            }}
            className={`h-full text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              activePage === 'workshops' ? 'text-brand' : 'text-slate-700 hover:text-brand'
            }`}
          >
            Masterclass
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={() => {
              setOpenMenu(null);
              navigateTo('corporate');
            }}
            className={`h-full text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
              activePage === 'corporate' ? 'text-brand' : 'text-slate-700 hover:text-brand'
            }`}
          >
            Corporate
          </button>

          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setOpenMenu('resources')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'resources'}
              onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              className={`h-full inline-flex items-center gap-1 text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                openMenu === 'resources' ? 'text-brand' : 'text-slate-700 hover:text-brand'
              }`}
            >
              <span>Resources</span>
              {openMenu === 'resources' ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            {/* Anchored under RESOURCES button, extending right (matching screenshot) */}
            {openMenu === 'resources' && (
              <div className="hidden lg:block absolute left-0 top-full w-[540px] bg-white border border-slate-200 rounded-b-xl shadow-xl p-6 z-50">
                {/* Group 1: FREE LEARNING EXPERIENCE */}
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mb-3">
                  FREE LEARNING EXPERIENCE
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigateTo('workshops');
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">Masterclass</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigateTo('home', 'curriculum-explorer');
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <PlaySquare className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">Video course</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigateTo('home', 'why-iit');
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">Blogs</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      setIsSearchOpen(true);
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">IIT Topics</span>
                  </button>
                </div>

                {/* Group 2: OTHER RESOURCES */}
                <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mt-6 mb-3">
                  OTHER RESOURCES
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTrackSlug('mobile-flutter');
                      setOpenMenu(null);
                      navigateTo('home', 'programs');
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4 text-brand shrink-0" />
                    <span className="text-sm font-medium text-slate-800">Mobile App</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigateTo('home', 'pathways');
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <Code2 className="w-4 h-4 text-brand shrink-0" />
                    <span className="text-sm font-medium text-slate-800">Coding Prep</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      setIsSyllabusOpen(true);
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">Free Certification Courses</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      openEnquiryModal('Advisor Callback', 'Madurai Campus');
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">Talk to counsellors</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      navigateTo('home', 'contact');
                    }}
                    className="p-3.5 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <Info className="w-4 h-4 text-slate-700 shrink-0" />
                    <span className="text-sm font-medium text-slate-800">About us</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
        )}

        {/* Right: Single Unified Login + Let's talk */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              navigateTo('admin');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 hover:border-brand hover:text-brand transition-colors cursor-pointer"
          >
            {currentUser
              ? currentUser.role === 'admin'
                ? 'Dashboard'
                : 'My Portal'
              : 'Sign in'}
          </button>

          <button
            type="button"
            onClick={() => openEnquiryModal('Enquire Now', 'Madurai Campus')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Let&apos;s talk</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 inline-flex items-center justify-center border border-slate-300 rounded-lg text-slate-800 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Centered 2-Column PROGRAM Mega-Menu */}
      {openMenu === 'program' && (
        <div
          onMouseEnter={() => setOpenMenu('program')}
          onMouseLeave={() => setOpenMenu(null)}
          className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[68px] w-full max-w-3xl bg-white border border-slate-200 rounded-xl shadow-xl p-6 z-50"
        >
          <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mb-4">
            ENGINEERING PROGRAMS • K.PUTHUR, MADURAI &amp; ONLINE
          </div>

          <div className="grid grid-cols-2 gap-3">
            {tracks.map((track) => {
              const Icon = TRACK_ICONS[track.slug] || Code2;
              const beginner = track.levels?.Beginner;
              return (
                <button
                  key={track.slug}
                  type="button"
                  onClick={() => handleSelectProgram(track.slug)}
                  className="p-4 border border-slate-200 rounded-lg hover:border-brand/50 bg-white hover:bg-surface-tint text-left flex items-start gap-3.5 transition-colors cursor-pointer"
                >
                  <Icon className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900 leading-snug">
                      {track.title}
                    </div>
                    <div className="mt-1 text-xs font-medium text-amber-700">
                      ★ {beginner?.format_label || 'Live Labs'} • Admissions Open
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}



      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigateTo('home');
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigateTo('home', 'programs');
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand"
          >
            Programs
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigateTo('workshops');
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand"
          >
            Masterclass
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigateTo('corporate');
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand"
          >
            Corporate
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigateTo('home', 'curriculum-explorer');
            }}
            className="block w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand"
          >
            Resources
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              navigateTo('admin');
            }}
            className="block w-full text-left px-3 py-2 text-sm font-semibold text-brand cursor-pointer"
          >
            {currentUser
              ? currentUser.role === 'admin'
                ? 'Dashboard'
                : 'My Portal'
              : 'Sign in'}
          </button>
        </div>
      )}

      {/* Placeholder Login Modal */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-sm w-full p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brand font-semibold">
                  IIT Academy Portal
                </p>
                <h2 id="login-modal-title" className="text-base font-bold text-slate-900">
                  Student &amp; Mentor Login
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                aria-label="Close login modal"
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLoginOpen(false);
              }}
              className="mt-4 space-y-3"
            >
              <div>
                <label htmlFor="login-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Email / Student ID
                </label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="student@inovatesolutiontechnology.in"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="login-password" className="block text-xs font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand"
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Authentication will be connected to Flask + PostgreSQL in the next phase.
              </p>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
