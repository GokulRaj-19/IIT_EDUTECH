import { ArrowRight, ArrowUpRight, Building2, CheckCircle2, Code2, GraduationCap, Users } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const ENGAGEMENT_MODELS = [
  {
    icon: Users,
    tag: '01 • ENTERPRISE TEAMS',
    title: 'Corporate Engineering Upskilling',
    description:
      'Custom hands-on sprints for product and IT teams adopting React, Python Flask, Java/Spring Boot, PostgreSQL, Docker, or Flutter.',
    points: [
      'Curriculum tailored to your active codebase',
      'Architecture, testing & query-tuning clinics',
      'Flexible live online or K.Puthur lab delivery',
    ],
    cta: 'Schedule Team Training',
    mode: 'Online',
  },
  {
    icon: GraduationCap,
    tag: '02 • COLLEGES & UNIVERSITIES',
    title: 'Campus Placement & Faculty Bootcamps',
    description:
      'End-to-end technical readiness programs, hands-on faculty workshops, and digital evaluation platform setups across Tamil Nadu.',
    points: [
      'Department-wide full-stack & AI coding labs',
      'Digital assessment & proctoring infrastructure',
      'Industry capstone mentorship with IST engineers',
    ],
    cta: 'Request Campus Partnership',
    mode: 'Madurai Campus',
  },
  {
    icon: Building2,
    tag: '03 • TALENT PIPELINE',
    title: 'Hire-Train-Deploy & Internships',
    description:
      'Source pre-vetted engineers trained inside Inovate Solution Technology workflows with code-reviewed GitHub portfolios.',
    points: [
      'Trained on PostgreSQL, REST APIs & modern UI',
      'Evaluated through real production capstones',
      'Zero-ramp-up onboarding for hiring teams',
    ],
    cta: 'Partner for Hiring',
    mode: 'Madurai Campus',
  },
];

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Skill-Gap & Stack Audit',
    detail: 'We map your team’s current stack, target architecture, and delivery bottlenecks.',
  },
  {
    step: '02',
    title: 'Custom Lab Blueprint',
    detail: 'Practising IST architects design hands-on labs around your real domain workflows.',
  },
  {
    step: '03',
    title: 'Live Sprints & Code Reviews',
    detail: 'Engineers build, test, and receive line-by-line PR reviews from senior mentors.',
  },
  {
    step: '04',
    title: 'Production Evaluation',
    detail: 'Final capstone assessment, performance metrics, and readiness report for leadership.',
  },
];

const CORPORATE_STACKS = [
  'React & TypeScript',
  'Python Flask & FastAPI',
  'Java & Spring Boot',
  'PostgreSQL & pgvector',
  'Docker & Kubernetes',
  'Flutter & Dart 3',
];

export default function CorporatePage() {
  const { openEnquiryModal } = useCurriculum();

  return (
    <div className="bg-surface-tint min-h-[calc(100vh-68px)]">
      {/* Dark Slate Hero Banner */}
      <section className="bg-[#111111] text-white border-b-2 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-red-400 font-semibold">
              INOVATE SOLUTION TECHNOLOGY • CORPORATE &amp; INSTITUTIONAL
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Upskill your engineering teams with practising software architects.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Practical corporate sprints, college placement labs, and talent pipelines backed by an
              active software product &amp; services company in K.Puthur, Madurai.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openEnquiryModal('Enquire Now', 'Online')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request Custom Proposal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="tel:+917708697677"
                className="font-mono text-xs text-slate-300 hover:text-white transition-colors"
              >
                Or call +91 77086 97677
              </a>
            </div>
          </div>

          <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-5 lg:w-80 shrink-0">
            <div className="font-mono text-[11px] uppercase tracking-wider text-blue-300 mb-3">
              Core Enterprise Stacks
            </div>
            <div className="grid grid-cols-1 gap-2">
              {CORPORATE_STACKS.map((stack) => (
                <div
                  key={stack}
                  className="flex items-center gap-2 text-xs text-slate-200 font-mono"
                >
                  <Code2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>{stack}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 Engagement Models */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-brand font-semibold">
            Engagement Models
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Built for IT teams, startups, and universities.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ENGAGEMENT_MODELS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.tag}
                className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-slate-500">{item.tag}</span>
                    <div className="w-8 h-8 rounded-lg bg-surface-tint border border-slate-200 flex items-center justify-center text-brand">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {item.points.map((pt) => (
                      <li key={pt} className="text-xs text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openEnquiryModal('Enquire Now', item.mode)}
                  className="mt-6 w-full py-2.5 px-4 rounded-lg border border-slate-200 bg-surface-tint hover:border-brand hover:text-brand text-slate-900 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {item.cta}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Delivery Process */}
      <section className="bg-white border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-brand font-semibold">
              How We Deliver
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              From skill-gap audit to production readiness.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_STEPS.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-xl bg-surface-tint border border-slate-200"
              >
                <div className="font-mono text-xs font-bold text-brand">{st.step}</div>
                <h3 className="mt-2 text-base font-bold text-slate-900">{st.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Dark Call Strip */}
      <div className="bg-[#111111] border-t-2 border-brand py-3.5 px-4 text-center">
        <p className="text-xs sm:text-sm text-slate-200 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>Planning a corporate sprint or campus bootcamp? Talk to us at</span>
          <a href="tel:+917708697677" className="font-mono font-bold text-white hover:underline">
            +91 77086 97677
          </a>
          <span>or</span>
          <button
            type="button"
            onClick={() => openEnquiryModal('Advisor Callback', 'Online')}
            className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-4 hover:text-blue-200 cursor-pointer"
          >
            <span>Request a Call</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </p>
      </div>
    </div>
  );
}
