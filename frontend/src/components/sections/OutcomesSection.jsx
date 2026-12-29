import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const OUTCOME_CARDS_META = [
  {
    image: '/outcomes-crimson-glass.jpg', // 01 Build
    href: '#projects',
    ctaLabel: 'Explore projects',
    overlayActive: 'linear-gradient(125deg, rgba(163, 22, 22, 0.88) 0%, rgba(183, 28, 28, 0.58) 55%, rgba(17, 17, 17, 0.65) 100%)',
    overlayIdle: 'linear-gradient(180deg, rgba(139, 20, 20, 0.68) 0%, rgba(139, 20, 20, 0.25) 50%, rgba(17, 17, 17, 0.72) 100%)',
  },
  {
    image: '/outcomes-practice.jpg', // 02 Practice
    href: '#courses',
    ctaLabel: 'Explore courses',
    overlayActive: 'linear-gradient(125deg, rgba(17, 17, 17, 0.90) 0%, rgba(30, 41, 59, 0.62) 55%, rgba(15, 23, 42, 0.70) 100%)',
    overlayIdle: 'linear-gradient(180deg, rgba(17, 24, 39, 0.70) 0%, rgba(17, 24, 39, 0.28) 50%, rgba(17, 17, 17, 0.75) 100%)',
  },
  {
    image: '/outcomes-verify.jpg', // 03 Verify
    href: '#why-iit',
    ctaLabel: 'See our standards',
    overlayActive: 'linear-gradient(125deg, rgba(127, 29, 29, 0.90) 0%, rgba(153, 27, 27, 0.60) 55%, rgba(24, 24, 27, 0.68) 100%)',
    overlayIdle: 'linear-gradient(180deg, rgba(127, 29, 29, 0.68) 0%, rgba(127, 29, 29, 0.25) 50%, rgba(17, 17, 17, 0.74) 100%)',
  },
  {
    image: '/outcomes-launch.jpg', // 04 Launch
    href: '#careers',
    ctaLabel: 'Explore careers',
    overlayActive: 'linear-gradient(125deg, rgba(185, 28, 28, 0.86) 0%, rgba(15, 23, 42, 0.62) 60%, rgba(17, 17, 17, 0.75) 100%)',
    overlayIdle: 'linear-gradient(180deg, rgba(39, 39, 42, 0.68) 0%, rgba(185, 28, 28, 0.25) 52%, rgba(17, 17, 17, 0.78) 100%)',
  },
];

export default function OutcomesSection() {
  const { outcomes, sectionHeaders } = useCurriculum();
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = outcomes.length > 0 ? Math.min(activeIndex, outcomes.length - 1) : 0;

  return (
    <section
      id="outcomes"
      className="scroll-mt-[68px] bg-white text-[#111111] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Clean Header */}
        <div className="pb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              {sectionHeaders.outcomes?.eyebrow || 'OUTCOMES'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
              {sectionHeaders.outcomes?.title || 'What you actually walk away with'}
            </h2>
          </div>
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400">
            Hover or click to explore
          </p>
        </div>

        {/* Rounded Expanding Photo Cards (Reference Layout) */}
        <div className="flex flex-col lg:flex-row gap-4 lg:h-[420px]">
          {outcomes.map((item, idx) => {
            const isActive = idx === safeIndex;
            const meta = OUTCOME_CARDS_META[idx % OUTCOME_CARDS_META.length];

            return (
              <div
                key={item.num}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`group relative overflow-hidden rounded-2xl text-left shadow-sm transition-all duration-500 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand min-h-[220px] lg:min-h-0 ${
                  isActive ? 'lg:flex-[2.4]' : 'lg:flex-[0.85]'
                }`}
              >
                {/* Unique Background Image Inside Each Card */}
                <img
                  src={meta.image}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out ${
                    isActive ? 'scale-105' : 'group-hover:scale-105'
                  }`}
                />

                {/* Rich Brand Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isActive ? meta.overlayActive : meta.overlayIdle,
                  }}
                />

                {/* Card Foreground Content */}
                <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between text-white">
                  {/* Top Row — Bold White Category Label */}
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xl sm:text-2xl font-bold tracking-tight text-white drop-shadow-sm">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs font-semibold text-white/80 bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full">
                      {item.num}
                    </span>
                  </div>

                  {/* Bottom Content — Full details on active, minimal label on collapsed */}
                  {isActive ? (
                    <div className="mt-10 max-w-md">
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-white/90 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-white/25">
                        <span className="text-xs font-semibold text-white/90">
                          {item.deliverable}
                        </span>
                        <a
                          href={meta.href}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span>{meta.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="hidden lg:flex items-center justify-between text-white/85 pt-6">
                      <span className="text-xs font-medium truncate pr-2">
                        {item.deliverable}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
