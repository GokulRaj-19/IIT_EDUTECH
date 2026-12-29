import { ArrowRight, Award, Code2, Terminal } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const ADVANTAGES = [
  {
    icon: Code2,
    title: 'Production-First Curriculum',
    description: 'Structured step-by-step training focused on building working software.',
  },
  {
    icon: Terminal,
    title: 'Inside an Active IT Company',
    description: 'Code reviews, Git workflows & architecture clinics with practising engineers.',
  },
  {
    icon: Award,
    title: 'Verified IST Certification',
    description: 'Project-verified completion credential backed by Inovate Solution Technology.',
  },
];

export default function AfterHeroBand() {
  const { openEnquiryModal } = useCurriculum();

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Sharp Enterprise 3-Column Strip (matching reference screenshot) */}
        <div className="bg-white border border-slate-200 px-6 sm:px-10 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          {ADVANTAGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={
                  idx > 0
                    ? 'md:pl-8 md:border-l md:border-slate-200'
                    : 'md:pr-8'
                }
              >
                <Icon className="w-5 h-5 text-brand" strokeWidth={1.75} aria-hidden="true" />
                <h2 className="mt-4 text-xl font-medium text-[#111111] tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Clean Enterprise Admissions Strip */}
        <div className="bg-surface-tint border border-slate-200 px-6 sm:px-10 py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Admissions Open • On-Campus &amp; Live Online
            </p>
            <h3 className="mt-1.5 text-xl font-semibold text-[#111111] tracking-tight">
              Schedule a free technical walkthrough with our engineering leads
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Visit our software lab or join an online demo session before enrolling in the next batch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openEnquiryModal('Book Campus Visit', 'Madurai Campus')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
