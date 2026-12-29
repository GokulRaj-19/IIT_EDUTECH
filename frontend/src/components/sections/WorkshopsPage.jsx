import { useState } from 'react';
import { ArrowUpRight, Award, Calendar, CheckCircle2, Code2, Gift, HelpCircle, Users, Video } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const WORKSHOPS = [
  {
    id: 'ws-rag',
    category: 'data-ai',
    categoryLabel: 'Data & AI',
    title: 'Design Next-Gen RAG Architectures with pgvector & Flask',
    mentor: 'Sathya Prakash • Lead Backend & Cloud Architect',
    date: 'Sat, Jan 10 • 10:00 AM – 12:30 PM',
    mode: 'K.Puthur Lab & Live Online',
    registered: 142,
  },
  {
    id: 'ws-fullstack',
    category: 'full-stack',
    categoryLabel: 'Full Stack',
    title: 'Build a Production Role-Based LMS with React & PostgreSQL',
    mentor: 'Aravind Rajendran • Principal Full Stack Engineer',
    date: 'Sun, Jan 11 • 10:30 AM – 1:00 PM',
    mode: 'K.Puthur Lab & Live Online',
    registered: 198,
  },
  {
    id: 'ws-devops',
    category: 'cloud-devops',
    categoryLabel: 'Cloud & DevOps',
    title: 'Dockerizing React + Flask + PostgreSQL for Zero-Downtime Cloud Deploys',
    mentor: 'Sathya Prakash • Lead Backend & Cloud Architect',
    date: 'Sat, Jan 17 • 10:00 AM – 12:30 PM',
    mode: 'Live Online',
    registered: 115,
  },
  {
    id: 'ws-flutter',
    category: 'mobile-flutter',
    categoryLabel: 'Mobile (Flutter)',
    title: 'Offline-First Flutter & Dart 3 Architecture Connected to REST APIs',
    mentor: 'Divya Karthikeyan • Senior Mobile Engineer',
    date: 'Sun, Jan 18 • 10:30 AM – 1:00 PM',
    mode: 'K.Puthur Lab & Live Online',
    registered: 129,
  },
];

const WHY_JOIN = [
  { icon: Code2, label: 'Designed for Production' },
  { icon: Award, label: 'IST Certificate' },
  { icon: Video, label: 'Live Coding Labs' },
  { icon: Users, label: 'IST Senior Mentors' },
  { icon: Gift, label: 'Starter Repo Included' },
  { icon: HelpCircle, label: '1-on-1 Q&A Session' },
];

const FILTER_TABS = [
  { id: 'all', label: 'All (4)' },
  { id: 'full-stack', label: 'Full Stack' },
  { id: 'data-ai', label: 'Data & AI' },
  { id: 'cloud-devops', label: 'Cloud & DevOps' },
  { id: 'mobile-flutter', label: 'Mobile (Flutter)' },
];

export default function WorkshopsPage() {
  const { openEnquiryModal, setActiveTrackSlug } = useCurriculum();
  const [filter, setFilter] = useState('all');

  const visibleWorkshops =
    filter === 'all' ? WORKSHOPS : WORKSHOPS.filter((w) => w.category === filter);

  const handleRegister = (ws) => {
    setActiveTrackSlug(ws.category);
    openEnquiryModal('Enquire Now', 'Madurai Campus');
  };

  return (
    <div className="bg-surface-tint min-h-[calc(100vh-68px)]">
      {/* Dark Slate Hero Banner (matching video 00:06-00:07) */}
      <section className="bg-[#111111] text-white border-b-2 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-red-400 font-semibold">
              IIT ACADEMY MASTERCLASS
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
              Designed for Production Engineering
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Free live technical sessions led by Inovate Solution Technology engineers in K.Puthur, Madurai.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {['AR', 'SP', 'DK'].map((initials) => (
              <div
                key={initials}
                className="w-11 h-11 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center font-mono text-xs font-bold text-white"
              >
                {initials}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-6">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={`py-3.5 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${active
                  ? 'border-brand text-brand'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Content: Event Cards Left + Why Join Sidebar Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 2-Column Workshop Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {visibleWorkshops.map((ws) => (
              <article
                key={ws.id}
                className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="bg-slate-900 text-white p-5">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-brand text-white">
                      {ws.categoryLabel}
                    </span>
                    <h2 className="mt-3 text-base font-bold leading-snug">{ws.title}</h2>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                      <Calendar className="w-3.5 h-3.5 text-brand shrink-0" />
                      <span className="font-mono">{ws.date}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-800">{ws.mentor}</p>
                    <p className="text-xs text-slate-500">{ws.mode}</p>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {ws.registered} registered
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRegister(ws)}
                    className="px-3.5 py-1.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Register Free
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Right: Why Join IIT Masterclasses Sidebar */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl shadow-sm p-6 lg:sticky lg:top-24">
            <p className="text-xs text-slate-500 font-medium">Why Join</p>
            <h2 className="text-lg font-bold text-slate-900 mt-0.5">IIT Academy Masterclasses</h2>

            <div className="mt-5 grid grid-cols-2 gap-4">
              {WHY_JOIN.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-3 rounded-lg bg-surface-tint border border-slate-200/80 flex flex-col items-start gap-2"
                  >
                    <Icon className="w-4 h-4 text-brand" aria-hidden="true" />
                    <span className="text-xs font-semibold text-slate-800 leading-tight">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openEnquiryModal('Advisor Callback', 'Madurai Campus')}
              className="mt-6 w-full py-2.5 px-4 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Request Workshop Schedule
            </button>
          </aside>
        </div>
      </div>

      {/* Bottom Dark Help Strip (matching video 00:06-00:07) */}
      <div className="bg-[#111111] border-t-2 border-brand py-3.5 px-4 text-center">
        <p className="text-xs sm:text-sm text-slate-200 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>Need Help? Talk to us at</span>
          <a href="tel:+917708697677" className="font-mono font-bold text-white hover:underline">
            +91 77086 97677
          </a>
          <span>or</span>
          <button
            type="button"
            onClick={() => openEnquiryModal('Advisor Callback', 'Madurai Campus')}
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
