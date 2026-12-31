import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Brain,
  Bug,
  Cloud,
  Code2,
  Megaphone,
  Palette,
  PenTool,
  Smartphone,
} from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';
import {
  PROJECT_CATEGORIES,
  PROJECTS_BY_CATEGORY,
  ROLE_FILTERS_BY_CATEGORY,
} from '../../data/courseProjects';

const ICON_MAP = {
  code: Code2,
  palette: Palette,
  smartphone: Smartphone,
  cloud: Cloud,
  megaphone: Megaphone,
  'bar-chart': BarChart3,
  bug: Bug,
  brain: Brain,
  'pen-tool': PenTool,
};

const TOP_PROJECTS_COUNT = 3;

export default function ProjectsSection() {
  const { projectsHeader, openEnquiryModal } = useCurriculum();
  const [activeCategoryId, setActiveCategoryId] = useState(PROJECT_CATEGORIES[0].id);

  const activeCategory =
    PROJECT_CATEGORIES.find((c) => c.id === activeCategoryId) || PROJECT_CATEGORIES[0];

  const topProjects = useMemo(() => {
    const roleFilters = ROLE_FILTERS_BY_CATEGORY[activeCategory.id] || [];
    return (PROJECTS_BY_CATEGORY[activeCategory.id] || [])
      .slice(0, TOP_PROJECTS_COUNT)
      .map((project, idx) => ({
        ...project,
        num: idx + 1,
        role: project.role || roleFilters[idx % roleFilters.length] || activeCategory.label,
      }));
  }, [activeCategory.id, activeCategory.label]);

  return (
    <section
      id="projects"
      className="scroll-mt-[68px] bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-20 sm:pb-24">
        {/* Clean Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-brand">
              {projectsHeader?.eyebrow || 'PROJECTS'}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight leading-tight">
              {projectsHeader?.title || 'Real-world systems you learn to build'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openEnquiryModal('Project Training Details', 'Madurai Campus')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-dark text-[#111111] text-xs font-bold tracking-wide transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <span>{projectsHeader?.ctaBtn || 'Talk to our team'}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* 9 Domain Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by domain"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Code2;
            const active = activeCategory.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand border-accent text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-brand hover:text-brand'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-accent' : 'text-brand'}`}
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Domain Title + Subtitle */}
        <div className="mt-7">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
            {activeCategory.label} projects
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            {activeCategory.subtitle}
          </p>
        </div>

        {/* Top 3 Projects Row */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {topProjects.map((project) => (
            <article
              key={`${activeCategory.id}-${project.num}`}
              onClick={() => openEnquiryModal(`Project: ${project.title}`, 'Madurai Campus')}
              className="group bg-white border border-slate-200 hover:border-brand rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 cursor-pointer"
            >
              <div>
                <span className="font-mono text-sm font-extrabold text-brand">
                  {String(project.num).padStart(2, '0')}
                </span>
                <p className="mt-2 text-xs font-semibold text-accent-ink">
                  {project.role}
                </p>
                <h4 className="mt-1 text-base sm:text-lg font-bold text-[#111111] leading-snug group-hover:text-brand transition-colors">
                  {project.title}
                </h4>
                <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {project.summary}
                </p>
                <p className="mt-3 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEnquiryModal(`Project: ${project.title}`, 'Madurai Campus');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] hover:text-brand transition-colors cursor-pointer"
                >
                  <span>Enquire now</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
