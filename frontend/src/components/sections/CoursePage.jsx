import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock, Terminal } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

export default function CoursePage() {
  const {
    tracks,
    levels,
    activeTrack,
    activeLevel,
    setActiveLevel,
    activeLevelData,
    navigateTo,
    openCoursePage,
    openEnquiryModal,
  } = useCurriculum();

  if (!activeTrack || !activeLevelData) return null;

  const totalHours = activeLevelData.modules.reduce((sum, m) => sum + m.hours, 0);

  return (
    <div className="bg-surface-tint min-h-[calc(100vh-68px)]">
      {/* Dark Slate Course Header */}
      <section className="bg-[#111111] text-white border-b-2 border-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {tracks.map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => openCoursePage(t.slug)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    t.slug === activeTrack.slug
                      ? 'bg-brand text-white'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {t.short_label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="text-xs font-semibold uppercase tracking-widest text-red-400">
                IIT Academy • K.Puthur, Madurai &amp; Live Online
              </div>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                {activeTrack.title}
              </h1>
              <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-2xl">
                {activeTrack.summary}
              </p>

              {/* Level Switcher */}
              <div className="mt-6 inline-flex rounded-lg bg-slate-800 p-1 border border-slate-700">
                {levels.map((lvl) => {
                  const active = lvl === activeLevel;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveLevel(lvl)}
                      className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        active ? 'bg-brand text-white' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openEnquiryModal('Enquire Now', 'Madurai Campus')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Enquire for This Course</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openEnquiryModal('Book Campus Visit', 'Madurai Campus')}
                  className="px-5 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Book K.Puthur Lab Visit
                </button>
              </div>
            </div>

            {/* Right Summary Card */}
            <div className="lg:col-span-4 bg-slate-800/70 border border-slate-700 rounded-xl p-6 space-y-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-red-300 font-semibold">
                  Selected Level
                </div>
                <div className="mt-1 text-lg font-bold text-white">
                  {activeLevelData.level} • {activeLevelData.format_label}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-700 text-xs">
                <div>
                  <div className="text-slate-400">Total Hands-on</div>
                  <div className="mt-0.5 font-semibold text-white">{totalHours} Hours</div>
                </div>
                <div>
                  <div className="text-slate-400">Batch Format</div>
                  <div className="mt-0.5 font-semibold text-white">Small-Group Live</div>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-700">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                  Core Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeLevelData.tech_tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-[11px] font-medium text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Capstone & Syllabus Modules */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Capstone Spotlight */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand">
            Mandatory Production Capstone
          </div>
          <h2 className="mt-1.5 text-xl font-bold text-slate-900">
            {activeLevelData.capstone_title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
            {activeLevelData.capstone_description}
          </p>
        </div>

        {/* Phase-by-Phase Curriculum */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Course Curriculum ({activeLevelData.modules.length} Phases)
          </h2>

          <div className="mt-6 space-y-4">
            {activeLevelData.modules.map((mod) => (
              <div
                key={mod.phase_number}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-2.5 py-1 rounded bg-red-50 text-brand border border-red-200 text-xs font-semibold">
                      Phase {mod.phase_number}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{mod.title}</h3>
                    <span className="text-xs font-medium text-slate-500">
                      ({mod.module_type})
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-brand" />
                    {mod.hours} hrs
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  {mod.topics.map((topic) => (
                    <div
                      key={topic}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-surface-tint border border-slate-200 text-xs font-medium text-slate-800"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-start gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <Terminal className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-slate-900">Hands-On Deliverable: </span>
                    {mod.assignment}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Call Strip */}
      <div className="bg-[#111111] border-t-2 border-brand py-3.5 px-4 text-center">
        <p className="text-xs sm:text-sm text-slate-200 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span>Questions about {activeTrack.short_label}? Talk to us at</span>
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
