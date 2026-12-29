import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const CARD_IMAGES = [
  '/outcomes-crimson-glass.jpg',
  '/outcomes-practice.jpg',
  '/outcomes-verify.jpg',
  '/outcomes-launch.jpg',
  '/admin-red-bg.jpg',
];

const CARD_GRADIENTS = [
  'linear-gradient(180deg, rgba(17,17,17,0.18) 0%, rgba(139,20,20,0.82) 100%)',
  'linear-gradient(180deg, rgba(17,24,39,0.20) 0%, rgba(17,24,39,0.85) 100%)',
  'linear-gradient(180deg, rgba(127,29,29,0.20) 0%, rgba(127,29,29,0.86) 100%)',
  'linear-gradient(180deg, rgba(30,41,59,0.20) 0%, rgba(15,23,42,0.88) 100%)',
  'linear-gradient(180deg, rgba(112,16,16,0.28) 0%, rgba(17,17,17,0.86) 100%)',
];

export default function CurriculumSection() {
  const { courses, sectionHeaders, openEnquiryModal } = useCurriculum();
  const scrollRef = useRef(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const isInteractingRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const rafRef = useRef(null);

  // 3 identical sets allow seamless infinite wrap in BOTH directions (left & right)
  const tripleCourses = [...courses, ...courses, ...courses];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || courses.length === 0) return;

    const getSetWidth = () => el.scrollWidth / 3;

    // Initialize cleanly in the middle set
    const init = () => {
      const w = getSetWidth();
      if (w > 0 && el.scrollLeft < 10) {
        el.scrollLeft = w;
      }
    };
    init();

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
    setSelectedCourse(course);
  };

  return (
    <section
      id="courses"
      className="scroll-mt-[68px] bg-white border-b border-slate-200 overflow-hidden py-12 sm:py-16"
    >
      {/* Signature Curved Panoramic Course Gallery (Varde Reference) */}
      <div className="relative w-full overflow-hidden">
        {/* Top White Concave Arch Overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 right-0 w-full h-9 sm:h-12 z-20 text-white"
        >
          <path d="M0,0 L1440,0 L1440,12 Q720,66 0,12 Z" fill="currentColor" />
        </svg>

        {/* Bottom White Concave Arch Overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-9 sm:h-12 z-20 text-white"
        >
          <path d="M0,56 L1440,56 L1440,44 Q720,-10 0,44 Z" fill="currentColor" />
        </svg>

        {/* Infinite Auto-Moving + Bidirectional Swipeable Strip */}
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
          className={`flex gap-3 sm:gap-4 overflow-x-auto select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {tripleCourses.map((course, idx) => {
            const realIdx = idx % courses.length;
            const imgSrc = CARD_IMAGES[realIdx % CARD_IMAGES.length];
            const overlay = CARD_GRADIENTS[realIdx % CARD_GRADIENTS.length];
            const num = String(realIdx + 1).padStart(2, '0');

            return (
              <button
                key={`${course.id}-${idx}`}
                type="button"
                onClick={() => handleCardClick(course)}
                className="group relative shrink-0 w-[235px] sm:w-[270px] lg:w-[295px] h-[330px] sm:h-[370px] overflow-hidden text-left bg-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand cursor-pointer"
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
                    <span className="font-mono text-[11px] font-semibold tracking-widest text-white/80">
                      {num}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-white/75 truncate max-w-[160px]">
                      {course.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-white leading-snug group-hover:underline underline-offset-4 decoration-white/60">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-xs text-white/80 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiet Gallery Meta Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 flex items-center justify-between gap-4">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-400">
          ( Swipe or click to explore )
        </p>
      </div>

      {/* Monumental Editorial Title Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-brand mb-2">
              ( {sectionHeaders.courses?.eyebrow || 'COURSES'} )
            </p>
            <div className="flex items-end gap-4 sm:gap-6">
              <h2 className="text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-tighter text-[#111111] leading-[0.92]">
                Courses
              </h2>
              <span className="pb-1.5 sm:pb-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-slate-400 leading-tight">
                Programs
                <br />
                Madurai · Online
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4 lg:text-right">
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Practical engineering tracks built around real tools, code reviews, and working applications — swipe both ways or click any card.
            </p>
            <button
              type="button"
              onClick={() => openEnquiryModal('Course Guidance', 'Madurai Campus')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] hover:bg-brand text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Talk to advisor</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Standalone In-App Course Details Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-detail-title"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                  {selectedCourse.category}
                </p>
                <h3 id="course-detail-title" className="mt-1 text-xl font-bold text-[#111111]">
                  {selectedCourse.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close course details"
                className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:text-brand flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed pb-4 border-b border-slate-200">
              {selectedCourse.description}
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#111111] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedCourse.title;
                  setSelectedCourse(null);
                  openEnquiryModal(title, 'Madurai Campus');
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
