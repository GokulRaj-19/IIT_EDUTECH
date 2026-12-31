import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const IST_COURSES_URL = 'https://lms.inovatesolutiontechnology.in/courses';

const CARD_IMAGES = [
  '/outcomes-crimson-glass.jpg',
  '/outcomes-practice.jpg',
  '/outcomes-verify.jpg',
  '/outcomes-launch.jpg',
  '/admin-red-bg.jpg',
];

const CARD_GRADIENTS = [
  'linear-gradient(180deg, rgba(17,17,17,0.18) 0%, rgba(139,20,20,0.84) 100%)',
  'linear-gradient(180deg, rgba(17,24,39,0.20) 0%, rgba(17,24,39,0.86) 100%)',
  'linear-gradient(180deg, rgba(127,29,29,0.20) 0%, rgba(127,29,29,0.87) 100%)',
  'linear-gradient(180deg, rgba(30,41,59,0.20) 0%, rgba(15,23,42,0.89) 100%)',
  'linear-gradient(180deg, rgba(112,16,16,0.28) 0%, rgba(17,17,17,0.88) 100%)',
];

const DEFAULT_FEE = '₹35,000';
const DEFAULT_DURATION = '12 Weeks';

function normalizeTitle(title = '') {
  return title.replace(/\bReact JS\b/gi, 'React.js');
}

function normalizeCategory(category = '', title = '') {
  const t = title.toLowerCase();
  const c = category.toLowerCase();

  if (t.includes('autocad')) return 'CAD';
  if (t.includes('verilog') || t.includes('vlsi')) return 'VLSI';
  if (t.includes('tally')) return 'ACCOUNTING';
  if (t.includes('react')) return 'FRONTEND';
  if (t.includes('flutter')) return 'MOBILE';
  if (t.includes('linux')) return 'DEVOPS';
  if (t.includes('power bi')) return 'ANALYTICS';
  if (c.includes('backend')) return 'BACKEND';
  if (c.includes('front end') || c.includes('frontend')) return 'FRONTEND';
  if (c.includes('full stack')) return 'FULL STACK';
  if (c.includes('cloud')) return 'CLOUD';
  if (c.includes('database')) return 'DATABASE';
  if (c.includes('data science')) return 'DATA SCIENCE';
  if (c.includes('marketing')) return 'MARKETING';
  if (c.includes('testing')) return 'TESTING';
  if (c === 'ai') return 'AI & ML';
  if (c.includes('security') || c.includes('it & software')) return 'SECURITY';
  if (c.includes('tally')) return 'ACCOUNTING';
  return category.toUpperCase();
}

export default function CurriculumSection() {
  const { courses, sectionHeaders, openEnquiryModal } = useCurriculum();
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const isInteractingRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const rafRef = useRef(null);

  // Triple the strip for seamless infinite scrolling in both directions
  const tripleCourses = [...courses, ...courses, ...courses];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || courses.length === 0) return;

    const getSetWidth = () => el.scrollWidth / 3;

    const wInit = getSetWidth();
    if (wInit > 0 && el.scrollLeft < 10) {
      el.scrollLeft = wInit;
    }

    const wrapIfNeeded = () => {
      const w = getSetWidth();
      if (w <= 0) return;
      if (el.scrollLeft >= w * 2) {
        el.scrollLeft -= w;
      } else if (el.scrollLeft <= 2) {
        el.scrollLeft += w;
      }
    };

    const tick = () => {
      if (!isInteractingRef.current && !dragRef.current.active) {
        el.scrollLeft += 0.65;
      }
      wrapIfNeeded();
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    const onScroll = () => wrapIfNeeded();
    el.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      el.removeEventListener('scroll', onScroll);
    };
  }, [courses.length]);

  const handleMouseDown = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.pageX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    const el = scrollRef.current;
    if (!dragRef.current.active || !el) return;
    const delta = e.pageX - dragRef.current.startX;
    if (Math.abs(delta) > 6) dragRef.current.moved = true;
    el.scrollLeft = dragRef.current.startScroll - delta * 1.25;
  };

  const endDrag = () => {
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleCardClick = (course) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    const targetUrl = course?.url || IST_COURSES_URL;
    const win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
    if (win) win.opener = null;
  };

  return (
    <section
      id="courses"
      className="scroll-mt-[68px] bg-[#FAF9F7] border-b border-slate-200 overflow-hidden pt-10 sm:pt-12 pb-10 sm:pb-12"
    >
      {/* Curved Panoramic Course Gallery */}
      <div className="relative w-full overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 right-0 w-full h-9 sm:h-12 z-20 text-[#FAF9F7]"
        >
          <path d="M0,0 L1440,0 L1440,12 Q720,66 0,12 Z" fill="currentColor" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-9 sm:h-12 z-20 text-[#FAF9F7]"
        >
          <path d="M0,56 L1440,56 L1440,44 Q720,-10 0,44 Z" fill="currentColor" />
        </svg>

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          onTouchStart={() => {
            isInteractingRef.current = true;
          }}
          onTouchEnd={() => {
            isInteractingRef.current = false;
          }}
          className={`flex gap-4 px-4 sm:px-6 overflow-x-auto select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {tripleCourses.map((course, idx) => {
            const realIdx = idx % courses.length;
            const imgSrc = CARD_IMAGES[realIdx % CARD_IMAGES.length];
            const overlay = CARD_GRADIENTS[realIdx % CARD_GRADIENTS.length];
            const num = String(realIdx + 1).padStart(2, '0');
            const displayTitle = normalizeTitle(course.title);
            const displayCategory = normalizeCategory(course.category, course.title);

            return (
              <button
                key={`${course.id}-${idx}`}
                type="button"
                onClick={() => handleCardClick(course)}
                className="group relative shrink-0 w-[265px] sm:w-[295px] lg:w-[315px] h-[365px] sm:h-[400px] overflow-hidden text-left bg-[#111111] border border-slate-200/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand cursor-pointer"
              >
                <img
                  src={imgSrc}
                  alt=""
                  draggable={false}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: overlay }}
                />

                <div className="relative z-10 h-full px-6 py-12 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-white/85">
                      {num}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent whitespace-nowrap">
                      {displayCategory}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-white leading-snug group-hover:underline underline-offset-4 decoration-accent/80">
                      {displayTitle}
                    </h3>
                    <p className="text-xs text-white/85 line-clamp-3 leading-relaxed break-words">
                      {course.description}
                    </p>

                    <div className="pt-2.5 border-t border-white/20 flex items-center justify-between gap-3 text-[11px] font-mono font-bold text-white whitespace-nowrap">
                      <span className="text-accent">{DEFAULT_FEE}</span>
                      <span className="text-white/90">{DEFAULT_DURATION}</span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Meta Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-500">
          Swipe or click any course to open details on IST Learn
        </p>
        <a
          href={IST_COURSES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
        >
          <span>Browse all courses on IST Learn</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Editorial Title Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-brand mb-2">
              {sectionHeaders.courses?.eyebrow || 'COURSES'}
            </p>
            <div className="flex flex-wrap items-end gap-4 sm:gap-6">
              <h2 className="text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-tighter text-[#111111] leading-[0.92]">
                Courses
              </h2>
              <span className="pb-1.5 sm:pb-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-500 leading-tight">
                Programs
                <br />
                Madurai · Online
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4 lg:text-right sm:pr-4">
            <p className="text-sm text-slate-600 leading-relaxed max-w-md">
              Practical engineering tracks built around real tools, code reviews, and working applications — click any card for the full syllabus, fee, and schedule.
            </p>
            <button
              type="button"
              onClick={() => openEnquiryModal('Course Guidance', 'Madurai Campus')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111111] hover:bg-brand text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Talk to advisor</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
