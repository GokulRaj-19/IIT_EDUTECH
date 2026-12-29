import { CheckCircle2, Code2, GitPullRequest, Layers, MessageSquare } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

export default function WhyIITSection() {
  const { pillars, sectionHeaders, sectionMeta } = useCurriculum();

  const p1 = pillars[0] || { num: '01', title: 'Real Industry Environment', description: '' };
  const p2 = pillars[1] || { num: '02', title: 'Build-First Learning', description: '' };
  const p3 = pillars[2] || { num: '03', title: 'Honest, Project-Verified Standards', description: '' };
  const p4 = pillars[3] || { num: '04', title: 'Direct Mentor Access', description: '' };

  const stages = (p1.stages || 'Spec, Build, Review, Ship')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const checklistItems = (
    p3.checklist || 'Working application code, Architecture & code review, Live demo verification'
  )
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const mentorChips = (
    p4.chips ||
    'Design: Architecture walkthroughs, Debug: Live problem solving, Review: Practical code feedback'
  )
    .split(',')
    .map((entry) => {
      const [tag, ...rest] = entry.split(':');
      return {
        tag: (tag || '').trim(),
        text: rest.join(':').trim(),
      };
    })
    .filter((c) => c.tag || c.text);

  return (
    <section
      id="why-iit"
      className="scroll-mt-[68px] bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Clean Split Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              {sectionHeaders.whyIit?.eyebrow || 'WHY IIT'}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight leading-tight">
              {sectionHeaders.whyIit?.title || 'Built for real engineering'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm md:text-right">
            {sectionMeta.whyIitSubtitle || 'Four standards that guide every session at IIT Academy.'}
          </p>
        </div>

        {/* Compact Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Card 01 — Wide Featured White Card with Workflow Pipeline */}
          <div className="md:col-span-7 relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between hover:border-slate-300 transition-colors">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage: 'radial-gradient(rgba(17,17,17,0.06) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold text-brand">{p1.num}</span>
              <span className="w-8 h-8 rounded-lg bg-[#FEF2F2] text-brand flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            {/* Minimal Engineering Workflow Visual */}
            <div className="relative z-10 my-4 flex flex-wrap items-center gap-2 sm:gap-2.5">
              {stages.map((stage, idx) => (
                <div key={`${stage}-${idx}`} className="flex items-center gap-2 sm:gap-2.5">
                  <div
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                      idx === stages.length - 1
                        ? 'bg-brand border-brand text-white shadow-sm'
                        : 'bg-white border-slate-200 text-[#111111]'
                    }`}
                  >
                    <span className={`font-mono text-[10px] mr-1.5 ${idx === stages.length - 1 ? 'text-white/75' : 'text-slate-400'}`}>
                      0{idx + 1}
                    </span>
                    {stage}
                  </div>
                  {idx < stages.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:block w-5 h-[1.5px] bg-slate-300" />
                  )}
                </div>
              ))}
            </div>

            <div className="relative z-10 max-w-lg">
              <h3 className="text-lg font-bold text-[#111111] tracking-tight">{p1.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{p1.description}</p>
            </div>
          </div>

          {/* Card 02 — Deep Crimson Architectural Glass Card with Build Preview */}
          <div
            className="md:col-span-5 relative overflow-hidden rounded-2xl text-white p-5 sm:p-6 flex flex-col justify-between shadow-sm"
            style={{
              backgroundImage:
                "linear-gradient(155deg, rgba(112, 16, 16, 0.84) 0%, rgba(160, 26, 26, 0.62) 55%, rgba(92, 12, 12, 0.82) 100%), url('/admin-red-bg.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'right center',
            }}
          >
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold text-white/85">{p2.num}</span>
              <span className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            {/* Frosted Glass Terminal / Build Strip */}
            <div className="relative z-10 my-4 rounded-xl bg-black/25 backdrop-blur-md border border-white/20 px-3.5 py-3 font-mono text-[11px] space-y-1.5 shadow-sm">
              <div className="flex items-center justify-between text-white/80 gap-2">
                <span className="truncate">{p2.terminalLine1 || '$ npm run build'}</span>
                <span className="text-emerald-300 font-semibold shrink-0">{p2.terminalStatus1 || '✓ passed'}</span>
              </div>
              <div className="flex items-center justify-between text-white/80 gap-2">
                <span className="truncate">{p2.terminalLine2 || '$ git push origin main'}</span>
                <span className="text-white font-semibold shrink-0">{p2.terminalStatus2 || 'live'}</span>
              </div>
              <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden mt-1.5">
                <div className="h-full w-4/5 bg-white rounded-full" />
              </div>
            </div>

            <div className="relative z-10">
              <h3 className="text-lg font-bold text-white tracking-tight">{p2.title}</h3>
              <p className="mt-1 text-sm text-white/85 leading-relaxed">{p2.description}</p>
            </div>
          </div>

          {/* Card 03 — White Card with Compact Verification Checklist */}
          <div className="md:col-span-5 rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold text-brand">{p3.num}</span>
              <span className="w-8 h-8 rounded-lg bg-[#FEF2F2] text-brand flex items-center justify-center shrink-0">
                <GitPullRequest className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            {/* Compact Verification Checklist */}
            <div className="my-4 space-y-1.5">
              {checklistItems.map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FEF2F2]/60 border border-red-100 text-xs font-semibold text-[#111111]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#111111] tracking-tight">{p3.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{p3.description}</p>
            </div>
          </div>

          {/* Card 04 — Wide Crisp White Card with Mentor Collaboration Visual */}
          <div className="md:col-span-7 relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between hover:border-slate-300 transition-colors">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs font-bold text-brand">{p4.num}</span>
              <span className="w-8 h-8 rounded-lg bg-[#FEF2F2] text-brand flex items-center justify-center shrink-0">
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>

            {/* Minimal Mentor Feedback Cards */}
            <div className="my-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {mentorChips.map((chip, idx) => (
                <div
                  key={`${chip.tag}-${idx}`}
                  className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand">
                    {chip.tag}
                  </span>
                  <p className="mt-0.5 text-xs font-semibold text-[#111111]">
                    {chip.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="max-w-lg">
              <h3 className="text-lg font-bold text-[#111111] tracking-tight">{p4.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{p4.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
