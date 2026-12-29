import { Bot, Code2, Cpu, GitBranch, MessageSquareCode, Rocket, Sparkles, Terminal } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const CARD_ICONS = [Sparkles, MessageSquareCode, Rocket, GitBranch];
const ICON_MAP = {
  sparkles: Sparkles,
  review: MessageSquareCode,
  rocket: Rocket,
  git: GitBranch,
  bot: Bot,
  cpu: Cpu,
  terminal: Terminal,
  code: Code2,
};
const TOOL_ICONS = [Terminal, Code2, Sparkles, Cpu, Rocket, GitBranch, Bot, Terminal, Code2, Cpu, GitBranch, Sparkles];

export default function AIFluentSection() {
  const { aiEdge, aiEdgeHeader } = useCurriculum();

  const toolNames = (aiEdgeHeader?.tools || '')
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const marqueeTools = [...toolNames, ...toolNames];

  return (
    <section
      id="ai-edge"
      className="scroll-mt-[68px] relative overflow-hidden text-white border-b border-slate-200"
      style={{
        backgroundImage:
          "linear-gradient(125deg, rgba(112, 16, 16, 0.90) 0%, rgba(163, 22, 22, 0.78) 55%, rgba(92, 12, 12, 0.92) 100%), url('/admin-red-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12">
        {/* Clean White Header */}
        <div className="max-w-3xl mb-12">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/75">
            {aiEdgeHeader?.eyebrow || 'MODERN ENGINEERING EDGE'}
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            {aiEdgeHeader?.title || 'Built for how software is actually shipped today.'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
            {aiEdgeHeader?.subtitle}
          </p>
        </div>

        {/* 4 Crisp White Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {aiEdge.map((item, idx) => {
            const Icon = (item.icon && ICON_MAP[item.icon]) || CARD_ICONS[idx % CARD_ICONS.length];
            return (
              <article
                key={`${item.title}-${idx}`}
                className="group bg-white rounded-xl p-6 sm:p-7 text-[#111111] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between min-h-[250px]"
              >
                <div>
                  <span className="inline-flex w-10 h-10 rounded-lg bg-[#FEF2F2] text-brand items-center justify-center mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[#111111] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-6 block h-[2px] w-8 bg-brand/30 group-hover:w-14 group-hover:bg-brand transition-all duration-300"
                />
              </article>
            );
          })}
        </div>

        {/* Bottom Tools Marquee Strip */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center gap-4 overflow-hidden">
          <span className="shrink-0 text-xs font-semibold tracking-wide text-white/80 whitespace-nowrap">
            {aiEdgeHeader?.toolsLabel || 'Tools you’ll learn with us:'}
          </span>

          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="animate-marquee-always flex items-center gap-7 w-max">
              {marqueeTools.map((name, idx) => {
                const ToolIcon = TOOL_ICONS[idx % TOOL_ICONS.length];
                return (
                  <div
                    key={`${name}-${idx}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white/95 whitespace-nowrap shrink-0"
                  >
                    <ToolIcon className="w-4 h-4 text-white/75" strokeWidth={1.9} aria-hidden="true" />
                    <span>{name}</span>
                    <span aria-hidden="true" className="ml-5 text-white/30">•</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
