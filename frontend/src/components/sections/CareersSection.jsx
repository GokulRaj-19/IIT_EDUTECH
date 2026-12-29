import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Database,
  Layers,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const ROLE_META = [
  {
    match: 'full stack',
    icon: Layers,
    topColor: '#D32F2F',
    sideLeft: '#A31F1F',
    sideRight: '#8E1616',
    lineColor: '#D32F2F',
    skills: ['Frontend UI', 'REST APIs', 'Databases', 'Deployment'],
    courseKeywords: ['full stack', 'python', 'java', 'web', 'front end'],
  },
  {
    match: 'backend',
    icon: Server,
    topColor: '#1E1E1E',
    sideLeft: '#111111',
    sideRight: '#080808',
    lineColor: '#1E1E1E',
    skills: ['Server Logic', 'APIs & Auth', 'Cloud Systems', 'CI/CD'],
    courseKeywords: ['backend', 'cloud', 'devops', 'aws', 'azure'],
  },
  {
    match: 'data',
    icon: Database,
    topColor: '#B71C1C',
    sideLeft: '#8B1414',
    sideRight: '#6E0F0F',
    lineColor: '#B71C1C',
    skills: ['Data Analysis', 'Dashboards', 'Python / SQL', 'ML Basics'],
    courseKeywords: ['data', 'ai', 'machine learning', 'analytics'],
  },
  {
    match: 'ui/ux',
    icon: Palette,
    topColor: '#374151',
    sideLeft: '#1F2937',
    sideRight: '#111827',
    lineColor: '#374151',
    skills: ['Wireframing', 'Design Systems', 'Responsive UI', 'Prototyping'],
    courseKeywords: ['ui/ux', 'front end', 'design', 'web'],
  },
  {
    match: 'mobile',
    icon: Smartphone,
    topColor: '#DC2626',
    sideLeft: '#991B1B',
    sideRight: '#7F1D1D',
    lineColor: '#DC2626',
    skills: ['Mobile UI', 'State Handling', 'API Integration', 'Testing'],
    courseKeywords: ['mobile', 'flutter', 'android', 'app'],
  },
  {
    match: 'qa',
    icon: ShieldCheck,
    topColor: '#27272A',
    sideLeft: '#18181B',
    sideRight: '#09090B',
    lineColor: '#27272A',
    skills: ['Test Planning', 'Automation', 'Bug Tracking', 'Release QA'],
    courseKeywords: ['test', 'qa', 'automation', 'cyber'],
  },
];

const COLOR_PALETTES = {
  red: { topColor: '#D32F2F', sideLeft: '#A31F1F', sideRight: '#8E1616', lineColor: '#D32F2F' },
  black: { topColor: '#1E1E1E', sideLeft: '#111111', sideRight: '#080808', lineColor: '#1E1E1E' },
  crimson: { topColor: '#B71C1C', sideLeft: '#8B1414', sideRight: '#6E0F0F', lineColor: '#B71C1C' },
  slate: { topColor: '#374151', sideLeft: '#1F2937', sideRight: '#111827', lineColor: '#374151' },
  'bright-red': { topColor: '#DC2626', sideLeft: '#991B1B', sideRight: '#7F1D1D', lineColor: '#DC2626' },
  charcoal: { topColor: '#27272A', sideLeft: '#18181B', sideRight: '#09090B', lineColor: '#27272A' },
};

const ICON_MAP = {
  layers: Layers,
  server: Server,
  database: Database,
  palette: Palette,
  smartphone: Smartphone,
  shield: ShieldCheck,
};

function getRoleMeta(role, index) {
  const title = role?.title || '';
  const lower = title.toLowerCase();
  const matched = ROLE_META.find((m) => lower.includes(m.match)) || ROLE_META[index % ROLE_META.length];
  const palette = (role?.color && COLOR_PALETTES[role.color]) || matched;
  const icon = (role?.icon && ICON_MAP[role.icon]) || matched.icon;
  const skills =
    typeof role?.skills === 'string' && role.skills.trim()
      ? role.skills.split(',').map((s) => s.trim()).filter(Boolean)
      : matched.skills;
  return {
    ...matched,
    ...palette,
    icon,
    skills,
  };
}

function IsometricSlab({ topColor, sideLeft, sideRight, icon: Icon, isSelected }) {
  return (
    <div
      className={`relative w-[124px] h-[74px] sm:w-[136px] sm:h-[80px] shrink-0 transition-transform duration-300 ${
        isSelected ? 'scale-105 -translate-y-0.5' : 'group-hover:scale-[1.03]'
      }`}
    >
      <svg
        viewBox="0 0 140 84"
        className="w-full h-full drop-shadow-[0_10px_14px_rgba(17,17,17,0.16)]"
        aria-hidden="true"
      >
        {/* Left extruded side */}
        <path
          d="M12 36 L70 66 L70 78 L12 48 Z"
          fill={sideLeft}
        />
        {/* Right extruded side */}
        <path
          d="M70 66 L128 36 L128 48 L70 78 Z"
          fill={sideRight}
        />
        {/* Top diamond face */}
        <path
          d="M70 6 L128 36 L70 66 L12 36 Z"
          fill={topColor}
        />
        {/* Subtle top gloss edge */}
        <path
          d="M70 6 L128 36 L70 66 L12 36 Z"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
      </svg>

      {/* Center white icon laid flat on the isometric plane */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center pb-2"
        style={{
          transform: 'rotate(-2deg) skewX(-6deg)',
        }}
      >
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-sm" strokeWidth={1.9} />
      </div>
    </div>
  );
}

export default function CareersSection() {
  const { careers, courses, sectionHeaders, sectionMeta, openEnquiryModal } = useCurriculum();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const safeIndex = selectedIndex < careers.length ? selectedIndex : 0;
  const activeRole = careers[safeIndex] || careers[0];
  const activeMeta = useMemo(
    () => getRoleMeta(activeRole, safeIndex),
    [activeRole, safeIndex]
  );

  const matchingCourses = useMemo(() => {
    if (typeof activeRole?.courses === 'string' && activeRole.courses.trim()) {
      return activeRole.courses
        .split(',')
        .map((title, i) => ({ id: `custom-${i}`, title: title.trim() }))
        .filter((c) => c.title);
    }
    if (!courses?.length || !activeMeta?.courseKeywords) return [];
    const found = courses.filter((course) => {
      const hay = `${course.title} ${course.category}`.toLowerCase();
      return activeMeta.courseKeywords.some((kw) => hay.includes(kw));
    });
    return (found.length ? found : courses).slice(0, 3);
  }, [activeRole?.courses, courses, activeMeta]);

  return (
    <section
      id="careers"
      className="scroll-mt-[68px] bg-white border-b border-slate-200 min-h-[calc(100vh-116px)] flex flex-col justify-center overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Stacked Isometric Career Layers */}
          <div
            role="tablist"
            aria-label="Career paths"
            className="lg:col-span-6 flex flex-col items-start justify-center"
          >
            {careers.map((role, idx) => {
              const meta = getRoleMeta(role, idx);
              const isSelected = idx === safeIndex;
              const Icon = meta.icon || Sparkles;

              return (
                <button
                  key={`${role.title}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`group relative w-full flex items-center text-left cursor-pointer focus:outline-none ${
                    idx > 0 ? '-mt-4 sm:-mt-5' : ''
                  }`}
                  style={{ zIndex: careers.length - idx }}
                >
                  {/* 3D Isometric Diamond Slab */}
                  <IsometricSlab
                    topColor={meta.topColor}
                    sideLeft={meta.sideLeft}
                    sideRight={meta.sideRight}
                    icon={Icon}
                    isSelected={isSelected}
                  />

                  {/* Horizontal Connector Line */}
                  <span
                    aria-hidden="true"
                    className={`h-[1.5px] shrink-0 transition-all duration-300 ${
                      isSelected ? 'w-10 sm:w-14 opacity-100' : 'w-6 sm:w-10 opacity-45 group-hover:opacity-90'
                    }`}
                    style={{ backgroundColor: meta.lineColor }}
                  />

                  {/* Role Title Label */}
                  <span
                    className={`pl-3 text-sm sm:text-base transition-colors duration-200 ${
                      isSelected
                        ? 'font-bold text-[#111111]'
                        : 'font-semibold text-slate-600 group-hover:text-[#111111]'
                    }`}
                  >
                    {role.title || `Role ${String(idx + 1).padStart(2, '0')}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column — Clean Editorial Spotlight */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              {sectionHeaders.careers?.eyebrow || 'CAREERS'}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] tracking-tight leading-[1.12]">
              {sectionHeaders.careers?.title || 'Roles you build toward'}
            </h2>

            {/* Dynamic Active Role Summary */}
            <div className="mt-6 pt-5 border-t border-slate-200 max-w-lg">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-brand">
                {String(safeIndex + 1).padStart(2, '0')} · {activeRole?.title}
              </p>
              <p className="mt-2 text-base text-slate-600 leading-relaxed">
                {activeRole?.note || 'Hands-on software training built around real engineering workflows and reviewed projects.'}
              </p>

              {/* Subtle Focus Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {activeMeta.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-[11px] font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Relevant Courses Inline Links */}
              {matchingCourses.length > 0 && (
                <p className="mt-4 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {sectionMeta.careersCoursesLabel || 'Courses:'}{' '}
                  </span>
                  {matchingCourses.map((c, i) => (
                    <span key={c.id}>
                      <a href="#courses" className="hover:text-brand underline-offset-2 hover:underline">
                        {c.title}
                      </a>
                      {i < matchingCourses.length - 1 ? ' · ' : ''}
                    </span>
                  ))}
                </p>
              )}
            </div>

            {/* Readiness Note + Pill CTA */}
            <div className="mt-7 flex flex-col items-start gap-4">
              <button
                type="button"
                onClick={() => openEnquiryModal(activeRole?.title || 'Career Guidance', 'Madurai Campus')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <span>{sectionMeta.careersCta || 'Talk to our team'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-slate-500">
                {sectionMeta.careersNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
