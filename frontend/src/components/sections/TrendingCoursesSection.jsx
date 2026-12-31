import { useCurriculum } from '../../context/CurriculumContext';

/* Real-style colorful multi-tone brand SVGs (zero external CDN dependency) */
function PythonLogo({ showApi = false }) {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path
        fill="#3776AB"
        d="M23.8 5c-9.8 0-9.2 4.2-9.2 4.2v4.4h9.4v1.3H10.9S5 14.2 5 24s5.1 9.5 5.1 9.5h3.1v-4.6s-.2-5.1 5-5.1h8.6s4.8.1 4.8-4.7V11S32.3 5 23.8 5zm-4.8 3.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z"
      />
      <path
        fill="#FFD43B"
        d="M24.2 43c9.8 0 9.2-4.2 9.2-4.2v-4.4H24v-1.3h13.1S43 33.8 43 24s-5.1-9.5-5.1-9.5h-3.1v4.6s.2 5.1-5 5.1h-8.6s-4.8-.1-4.8 4.7V37S15.7 43 24.2 43zm4.8-3.5a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4z"
      />
      {showApi && (
        <g>
          <rect x="26" y="3" width="19" height="11" rx="3" fill="#111827" />
          <text
            x="35.5"
            y="10.8"
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
            fill="#FFFFFF"
          >
            API
          </text>
        </g>
      )}
    </svg>
  );
}

function JavaLogo({ showSpring = false }) {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path
        d="M22 6c2 4-3 6-1 10 1 2 3 3 2 5"
        fill="none"
        stroke="#E76F00"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M28 8c1.5 3-2 5-.5 8"
        fill="none"
        stroke="#E76F00"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M14 23h18v7a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8v-7z"
        fill="#5382A1"
      />
      <path
        d="M32 25h3a4 4 0 0 1 0 8h-3"
        fill="none"
        stroke="#5382A1"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <ellipse cx="23" cy="23" rx="9" ry="2.2" fill="#3B6482" />
      <path
        d="M10 39c4 3 22 3 26 0"
        fill="none"
        stroke="#E76F00"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {showSpring && (
        <g>
          <circle cx="37" cy="12" r="7" fill="#6DB33F" />
          <path
            d="M34 14.5c0-3 2.5-5.5 5.5-5.5 0 3.5-2 6-5.5 5.5z"
            fill="#FFFFFF"
          />
        </g>
      )}
    </svg>
  );
}

function ReactLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <circle cx="24" cy="24" r="3.6" fill="#0EA5E9" />
      <ellipse cx="24" cy="24" rx="18" ry="6.8" fill="none" stroke="#06B6D4" strokeWidth="2.2" />
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="6.8"
        fill="none"
        stroke="#0EA5E9"
        strokeWidth="2.2"
        transform="rotate(60 24 24)"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="18"
        ry="6.8"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2.2"
        transform="rotate(120 24 24)"
      />
    </svg>
  );
}

function AwsLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-12 h-11" aria-hidden="true">
      <text
        x="24"
        y="25"
        textAnchor="middle"
        fontSize="16"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        fill="#232F3E"
        letterSpacing="-0.5"
      >
        aws
      </text>
      <path
        d="M9 31c9 6.5 21 6.5 30 0"
        fill="none"
        stroke="#FF9900"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M35.5 29.5l4.2 1.2-1.8 4"
        fill="none"
        stroke="#FF9900"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AzureLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path d="M18.5 7L6 34.5h9.5L26 7z" fill="#0078D4" />
      <path d="M27.5 14L20 30.5l10 8H42L27.5 14z" fill="#38BDF8" />
      <path d="M20 30.5l10 8H13l7-8z" fill="#005A9E" />
    </svg>
  );
}

function DevOpsLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-12 h-11" aria-hidden="true">
      <defs>
        <linearGradient id="devopsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="35%" stopColor="#10B981" />
          <stop offset="70%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      <path
        d="M15.5 15c-5 0-9.5 4-9.5 9s4.5 9 9.5 9c6.5 0 10.5-18 17-18 5 0 9.5 4 9.5 9s-4.5 9-9.5 9c-6.5 0-10.5-18-17-18z"
        fill="none"
        stroke="url(#devopsGrad)"
        strokeWidth="5.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FlutterLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path d="M26 5L9 22l5.5 5.5L37 5z" fill="#47C5FB" />
      <path d="M26 21.5L16.5 31 22 36.5 37 21.5z" fill="#47C5FB" />
      <path d="M22 36.5L27.5 42H37l-9.5-9.5z" fill="#0175C2" />
      <path d="M16.5 31L22 25.5 27.5 31 22 36.5z" fill="#02569B" />
    </svg>
  );
}

function PowerBILogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <rect x="8" y="25" width="9" height="17" rx="2.5" fill="#F2C811" />
      <rect x="19.5" y="16" width="9" height="26" rx="2.5" fill="#E6AD10" />
      <rect x="31" y="7" width="9" height="35" rx="2.5" fill="#C89008" />
    </svg>
  );
}

function DatabaseLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path d="M10 14v20c0 4 6.3 7 14 7s14-3 14-7V14H10z" fill="#0284C7" />
      <ellipse cx="24" cy="14" rx="14" ry="6" fill="#38BDF8" />
      <path
        d="M10 23c0 3.3 6.3 6 14 6s14-2.7 14-6"
        fill="none"
        stroke="#E0F2FE"
        strokeWidth="2.2"
      />
      <path
        d="M10 31.5c0 3.3 6.3 6 14 6s14-2.7 14-6"
        fill="none"
        stroke="#BAE6FD"
        strokeWidth="2.2"
      />
    </svg>
  );
}

function UiUxLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-12 h-11" aria-hidden="true">
      <circle cx="17" cy="24" r="12" fill="#F97316" opacity="0.92" />
      <circle cx="31" cy="24" r="12" fill="#FBBF24" opacity="0.9" />
      <text x="15.5" y="27.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF" fontFamily="system-ui, sans-serif">
        UX
      </text>
      <text x="32.5" y="27.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#111827" fontFamily="system-ui, sans-serif">
        UI
      </text>
    </svg>
  );
}

function AiMlLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <defs>
        <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="32" height="32" rx="9" fill="url(#aiGrad)" />
      <path d="M16 14v-3M24 14v-3M32 14v-3M16 37v-3M24 37v-3M32 37v-3M11 19h-3M11 29h-3M40 19h-3M40 29h-3" stroke="#C7D2FE" strokeWidth="2" strokeLinecap="round" />
      <text
        x="24"
        y="28.5"
        textAnchor="middle"
        fontSize="13.5"
        fontWeight="800"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
      >
        AI
      </text>
    </svg>
  );
}

function DataScienceLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <circle cx="22" cy="24" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
      <polyline
        points="13,29 19,22 23,26 30,17"
        fill="none"
        stroke="#0284C7"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="17" r="2.6" fill="#D32F2F" />
      <path d="M32 34l8 8" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function DigitalMarketingLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path d="M10 21h9l13-9v24l-13-9h-9a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2z" fill="#D32F2F" />
      <path d="M14 27l3 10h5l-3-10" fill="#1E293B" />
      <path d="M35 18c3 2.5 3 9.5 0 12" fill="none" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M39 14c5 4.5 5 15.5 0 20" fill="none" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function TallyLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <rect x="7" y="7" width="34" height="34" rx="8" fill="#0F766E" />
      <path d="M15 16h18v5h-6.5v13h-5V21H15v-5z" fill="#FFFFFF" />
      <circle cx="35" cy="35" r="4" fill="#FBBF24" />
    </svg>
  );
}

function VlsiLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <rect x="13" y="13" width="22" height="22" rx="3" fill="#0F172A" />
      <rect x="18" y="18" width="12" height="12" rx="1.5" fill="#10B981" />
      <path
        d="M18 13V7M24 13V7M30 13V7M18 41v-6M24 41v-6M30 41v-6M13 18H7M13 24H7M13 30H7M41 18h-6M41 24h-6M41 30h-6"
        stroke="#0EA5E9"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="2.5" fill="#FFFFFF" />
    </svg>
  );
}

function AutoCadLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path d="M24 6L8 40h8l8-18 8 18h8L24 6z" fill="#DC2626" />
      <path d="M24 6l8 34h8L24 6z" fill="#991B1B" />
      <rect x="15" y="29" width="18" height="4.5" rx="1" fill="#FCA5A5" />
    </svg>
  );
}

function CyberSecurityLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <path d="M24 5l15 6v12c0 10.2-6.4 17.6-15 20.5C15.4 40.6 9 33.2 9 23V11l15-6z" fill="#0284C7" />
      <path d="M24 5l15 6v12c0 10.2-6.4 17.6-15 20.5V5z" fill="#0369A1" />
      <rect x="18" y="22" width="12" height="10" rx="2" fill="#FFFFFF" />
      <path d="M20.5 22v-3a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="24" cy="27" r="1.5" fill="#0284C7" />
    </svg>
  );
}

function TestingLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <rect x="7" y="9" width="28" height="24" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.5" />
      <path d="M7 16h28" stroke="#16A34A" strokeWidth="2" />
      <circle cx="12" cy="12.5" r="1.4" fill="#EF4444" />
      <circle cx="16.5" cy="12.5" r="1.4" fill="#F59E0B" />
      <circle cx="21" cy="12.5" r="1.4" fill="#16A34A" />
      <path
        d="M15 25l4 4 8-8"
        fill="none"
        stroke="#16A34A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="31" r="7" fill="#16A34A" />
      <path d="M39 36l4 4" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
      <circle cx="34" cy="31" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}

function LinuxLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <ellipse cx="24" cy="27" rx="12" ry="14" fill="#111827" />
      <circle cx="24" cy="15" r="8.5" fill="#111827" />
      <ellipse cx="24" cy="29" rx="7.5" ry="10" fill="#FFFFFF" />
      <circle cx="21" cy="14" r="2.2" fill="#FFFFFF" />
      <circle cx="27" cy="14" r="2.2" fill="#FFFFFF" />
      <circle cx="21.4" cy="14.2" r="1" fill="#111827" />
      <circle cx="26.6" cy="14.2" r="1" fill="#111827" />
      <path d="M20.5 18.5c2 2 5 2 7 0l-3.5-2-3.5 2z" fill="#F59E0B" />
      <ellipse cx="17" cy="40" rx="5" ry="2.6" fill="#F59E0B" />
      <ellipse cx="31" cy="40" rx="5" ry="2.6" fill="#F59E0B" />
    </svg>
  );
}

function DefaultTechLogo() {
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      <rect x="8" y="8" width="32" height="32" rx="8" fill="#FEF2F2" stroke="#D32F2F" strokeWidth="2.5" />
      <path d="M18 19l-5 5 5 5M30 19l5 5-5 5M26 16l-4 16" fill="none" stroke="#D32F2F" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CourseBrandLogo({ title = '' }) {
  const t = title.toLowerCase();
  if (t.includes('python backend')) return <PythonLogo showApi />;
  if (t.includes('python')) return <PythonLogo />;
  if (t.includes('java backend')) return <JavaLogo showSpring />;
  if (t.includes('java')) return <JavaLogo />;
  if (t.includes('react')) return <ReactLogo />;
  if (t.includes('aws')) return <AwsLogo />;
  if (t.includes('azure')) return <AzureLogo />;
  if (t.includes('devops')) return <DevOpsLogo />;
  if (t.includes('flutter')) return <FlutterLogo />;
  if (t.includes('power bi')) return <PowerBILogo />;
  if (t.includes('database')) return <DatabaseLogo />;
  if (t.includes('ui/ux')) return <UiUxLogo />;
  if (t.includes('data science')) return <DataScienceLogo />;
  if (t.includes('artificial intelligence')) return <AiMlLogo />;
  if (t.includes('digital marketing')) return <DigitalMarketingLogo />;
  if (t.includes('tally')) return <TallyLogo />;
  if (t.includes('verilog') || t.includes('vlsi')) return <VlsiLogo />;
  if (t.includes('autocad')) return <AutoCadLogo />;
  if (t.includes('cyber security')) return <CyberSecurityLogo />;
  if (t.includes('testing') || t.includes('qa')) return <TestingLogo />;
  if (t.includes('linux')) return <LinuxLogo />;
  return <DefaultTechLogo />;
}

function getShortLabel(title = '') {
  return title
    .replace('Artificial Intelligence & Machine Learning', 'AI & ML')
    .replace('Cloud Computing & AWS', 'AWS Cloud')
    .replace('Cloud Computing & Azure', 'Azure Cloud')
    .replace('Full Stack with Python', 'Python Full Stack')
    .replace('Full Stack with Java', 'Java Full Stack')
    .replace('DevOps Engineering', 'DevOps');
}

export default function TrendingCoursesSection() {
  const { courses } = useCurriculum();
  const trendingCourses = courses.filter((course) => course.isTrending !== false);

  return (
    <section
      id="trending-courses"
      className="scroll-mt-[68px] bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Clean Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-9">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
            Top <span className="text-brand">Trending Courses</span> at IIT Academy
          </h2>
          <p className="font-mono text-xs font-semibold tracking-wider text-accent-ink uppercase">
            {String(trendingCourses.length).padStart(2, '0')} PROGRAMS
          </p>
        </div>

        {/* Clean 7-Column Real Brand Logo Tile Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {trendingCourses.map((course) => (
            <a
              key={course.id}
              href={course.url || 'https://lms.inovatesolutiontechnology.in/courses'}
              target="_blank"
              rel="noopener noreferrer"
              title={course.title}
              className="group rounded-xl bg-white border border-slate-200/90 hover:border-brand hover:shadow-md hover:-translate-y-0.5 px-3 py-5 flex flex-col items-center justify-center text-center gap-3 transition-all duration-200"
            >
              <div className="h-12 flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                <CourseBrandLogo title={course.title} />
              </div>
              <span className="text-xs font-semibold text-[#111111] group-hover:text-brand leading-snug line-clamp-2 transition-colors">
                {getShortLabel(course.title)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
