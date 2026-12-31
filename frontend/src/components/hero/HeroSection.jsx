import { ChevronRight } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

export default function HeroSection() {
  const { courses, heroContent } = useCurriculum();

  return (
    <section
      className="relative min-h-[calc(100vh-116px)] bg-white text-slate-900 flex flex-col justify-between border-b border-slate-200 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at center, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.35) 55%, rgba(255,255,255,0.08) 100%), url('/hero-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >

      {/* Centered Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-12 pb-6 text-center">
        {/* Static Eyebrow Tagline */}
        <p className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-brand">
          {heroContent.eyebrow}
        </p>

        {/* Display Headline with Brand Red Accent */}
        <h1 className="mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight leading-[1.12] text-slate-900">
          {heroContent.headlineTop}
          <span className="block">
            {heroContent.headlineLine2Prefix}{' '}
            <span className="text-brand">{heroContent.headlineHighlight}</span>
          </span>
        </h1>

        {/* 2-Line Subheadline */}
        <div className="mt-5 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          <p className="font-semibold text-slate-800">
            {heroContent.sublineLead}
          </p>
          <p className="mt-1">
            {heroContent.sublineBody}
            <span className="block">
              at{' '}
              <span className="font-medium text-slate-800 whitespace-nowrap">
                {heroContent.companyName}
              </span>{' '}
              {heroContent.locationSuffix}
            </span>
          </p>
        </div>

        {/* Dual Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={heroContent.primaryBtnLink || '#courses'}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors"
          >
            <span>{heroContent.primaryBtn}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={heroContent.secondaryBtnLink || '#admissions'}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-accent hover:bg-accent-dark text-[#111111] text-sm font-bold shadow-xs transition-colors"
          >
            {heroContent.secondaryBtn}
          </a>
        </div>
      </div>

      {/* Seamless Infinite Horizontal Programs Marquee (synced with Admin Courses) */}
      <div className="w-full py-5">
        <div className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-3">
          {heroContent.marqueeLabel}
        </div>

        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          }}
        >
          <div
            className="animate-marquee items-center"
            style={{ animationDuration: '55s' }}
          >
            {[...courses, ...courses].map((course, idx) => (
              <a
                key={`${course.id}-${idx}`}
                href={course.url || 'https://lms.inovatesolutiontechnology.in/courses'}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-8 text-sm font-medium text-slate-700 hover:text-brand whitespace-nowrap transition-colors"
              >
                {course.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
