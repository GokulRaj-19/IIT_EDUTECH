import { Award, Briefcase, Clock, FolderGit2, Phone, UserCheck, Wallet } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const FEATURE_ICONS = [UserCheck, FolderGit2, Award, Wallet, Clock, Briefcase];

export default function KeyFeaturesSection() {
  const { keyFeatures, keyFeaturesHeader, contactInfo, openEnquiryModal } = useCurriculum();
  const phoneDisplay = contactInfo?.phone || '+91 77086 97677';
  const phoneHref = `tel:${phoneDisplay.replace(/\s+/g, '')}`;

  return (
    <section
      id="key-features"
      className="scroll-mt-[68px] relative overflow-hidden bg-white text-[#111111] border-b border-slate-200"
    >
      {/* Subtle Light Architectural Glass Background */}
      <img
        src="/outcomes-practice.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      {/* Airy Soft White-to-Blush Wash for Crisp Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(254,242,242,0.72) 55%, rgba(255,255,255,0.92) 100%)',
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
        {/* Header */}
        <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-brand">
          {keyFeaturesHeader?.eyebrow || 'TRAINING STANDARDS'}
        </p>
        <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
          {keyFeaturesHeader?.title || 'Key Features'}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
          {keyFeaturesHeader?.subtitle}
        </p>

        {/* 6 Centered Feature Pillars (3x2 Grid) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {keyFeatures.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <div key={`${item.title}-${idx}`} className="group flex flex-col items-center text-center px-3">
                <div className="w-15 h-15 rounded-2xl bg-white border border-slate-200 shadow-sm group-hover:border-brand group-hover:bg-brand group-hover:shadow-md flex items-center justify-center transition-all duration-300 mb-5">
                  <Icon
                    className="w-6 h-6 text-brand group-hover:text-white transition-colors duration-300"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xs">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Clean Floating White CTA Card */}
        <div className="mt-16 rounded-2xl bg-white border border-slate-200 shadow-md px-6 sm:px-10 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-left">
          <div>
            <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#111111] leading-snug">
              {keyFeaturesHeader?.ctaTitlePrefix ?? 'Upskill at'}{' '}
              <span className="text-brand">{keyFeaturesHeader?.ctaHighlight ?? 'IIT Academy'}</span>{' '}
              {keyFeaturesHeader?.ctaTitleSuffix ?? 'and Build Real Software'}
            </h3>
            <p className="mt-1.5 text-sm text-slate-500">
              {keyFeaturesHeader?.ctaSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-300 hover:border-brand hover:text-brand text-xs sm:text-sm font-semibold text-[#111111] transition-colors"
            >
              <Phone className="w-4 h-4 text-brand" aria-hidden="true" />
              <span>{phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => openEnquiryModal(keyFeaturesHeader?.ctaBtn || 'Request a Call Back', 'Madurai Campus')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span>{keyFeaturesHeader?.ctaBtn || 'Request a Call Back'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
