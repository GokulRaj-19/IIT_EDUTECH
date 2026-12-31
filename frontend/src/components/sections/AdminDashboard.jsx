import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  FolderGit2,
  Globe,
  GraduationCap,
  GripVertical,
  Building2,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  Target,
  Award,
  Upload,
  Cpu,
  Handshake,
  Layers,
  MousePointerClick,
} from 'lucide-react';
import {
  DEFAULT_ADMISSIONS,
  DEFAULT_AI_EDGE,
  DEFAULT_AI_EDGE_HEADER,
  DEFAULT_CAREERS,
  DEFAULT_FAQS,
  DEFAULT_KEY_FEATURES,
  DEFAULT_KEY_FEATURES_HEADER,
  DEFAULT_OUTCOMES,
  DEFAULT_PARTNERS,
  DEFAULT_PARTNERS_HEADER,
  DEFAULT_PILLARS,
  DEFAULT_PROJECTS,
  useCurriculum,
} from '../../context/CurriculumContext';
import { IST_COURSES } from '../../data/istCourses';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'masterclass', label: 'Masterclass', icon: GraduationCap },
  { id: 'corporate', label: 'Corporate', icon: Building2 },
  { id: 'resources', label: 'Resources', icon: Globe },
  { id: 'hero', label: 'Hero', icon: Sparkles },
  { id: 'trending-courses', label: 'Trending Courses', icon: TrendingUp },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'key-features', label: 'Key Features', icon: Layers },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'outcomes', label: 'Outcomes', icon: Target },
  { id: 'why-iit', label: 'Why IIT', icon: Award },
  { id: 'ai-edge', label: 'AI Edge', icon: Cpu },
  { id: 'careers', label: 'Careers', icon: Briefcase },
  { id: 'partners', label: 'Partners', icon: Handshake },
  { id: 'admissions', label: 'Admissions', icon: ClipboardList },
  { id: 'faq', label: 'FAQ', icon: HelpCircle },
  { id: 'buttons', label: 'Buttons & Links', icon: MousePointerClick },
  { id: 'contact', label: 'Footer & Contact', icon: MapPin },
];

const INITIAL_PROJECTS = [
  { id: 'lms', num: '01', category: 'Education System', title: 'LMS', description: 'A structured home for teaching, course delivery, and learner progress tracking.', image: '/projects/hospital-management.jpg' },
  { id: 'event-ticketing', num: '02', category: 'Event Platform', title: 'Event & Ticketing', description: 'From online registration and seat management to a well-organized event.', image: '/projects/student-activity.jpg' },
  { id: 'pdf-studio', num: '03', category: 'Document Utility', title: 'PDF Studio', description: 'Manage, merge, split, compress, and organize PDF documents cleanly.', image: '/projects/hospital-management.jpg' },
  { id: 'flip-book', num: '04', category: 'Interactive Media', title: 'Flip Book', description: 'Convert standard PDFs into interactive digital flipbooks for the web.', image: '/projects/student-activity.jpg' },
  { id: 'billing-pos', num: '05', category: 'Business Software', title: 'Billing & POS', description: 'Keep the sales desk, invoicing, and stock records completely in step.', image: '/projects/hospital-management.jpg' },
  { id: 'erp', num: '06', category: 'Enterprise Suite', title: 'ERP', description: 'Operations connected seamlessly, from purchase workflows to reporting.', image: '/projects/student-activity.jpg' },
];

const INITIAL_OUTCOMES = [
  { num: '01', label: 'Build', title: 'Ship Working Software', deliverable: 'Deployed Live Project', description: 'Move from syntax exercises to complete, functioning applications built end to end.' },
  { num: '02', label: 'Practice', title: 'Think Like an Engineer', deliverable: 'Reviewed Code Repository', description: 'Break down real problems, debug methodically, and write maintainable code.' },
  { num: '03', label: 'Verify', title: 'Verified Proof of Work', deliverable: 'IST Verified Credential', description: 'Earn a project-reviewed certificate from Inovate Solution Technology.' },
  { num: '04', label: 'Launch', title: 'Ready for What’s Next', deliverable: 'Interview-Ready Portfolio', description: 'Walk into internships, interviews, or freelance work with real examples.' },
];

const INITIAL_PILLARS = [
  { num: '01', title: 'Real Industry Environment', description: 'Train inside Inovate Solution Technology’s active engineering culture.' },
  { num: '02', title: 'Build-First Learning', description: 'Spend most of your time writing, testing, and fixing real application features.' },
  { num: '03', title: 'Honest, Project-Verified Standards', description: 'Progress is measured by working software, not attendance sheets.' },
  { num: '04', title: 'Direct Mentor Access', description: 'Ask architecture questions and get practical guidance when you get stuck.' },
];

const INITIAL_CAREERS = [
  { title: 'Full Stack Developer', note: 'Web apps, APIs, and databases.' },
  { title: 'Backend & Cloud Engineer', note: 'Server logic and cloud systems.' },
  { title: 'Data & AI Associate', note: 'Analysis, dashboards, and ML basics.' },
  { title: 'UI/UX & Frontend Designer', note: 'Clean, responsive user interfaces.' },
  { title: 'Mobile App Developer', note: 'Cross-platform mobile applications.' },
  { title: 'QA & Testing Engineer', note: 'Test planning and release quality.' },
];

const INITIAL_STEPS = [
  { num: '01', title: 'Submit Enquiry', description: 'Share your details and preferred course.' },
  { num: '02', title: 'Counsel & Review', description: 'Confirm your level and batch schedule with our team.' },
  { num: '03', title: 'Confirm Enrollment', description: 'Complete registration and start hands-on training.' },
];

const INITIAL_FAQS = [
  { category: 'Program', q: 'What is IIT Academy?', a: 'IIT Academy is the education wing of Inovate Solution Technology offering practical software training.' },
  { category: 'Program', q: 'How is this different from a regular coaching centre?', a: 'Learners focus on real engineering workflows, debugging, and working applications instead of theory slides.' },
  { category: 'Program', q: 'Do I need prior coding experience to join?', a: 'No. Structured starting paths are available for complete beginners and experienced learners.' },
  { category: 'Curriculum & Projects', q: 'Which courses are offered at IIT Academy?', a: 'Development, full stack, backend, cloud & DevOps, data & AI, UI/UX, mobile apps, testing, cybersecurity, and electronics.' },
  { category: 'Curriculum & Projects', q: 'Will I build real projects during the course?', a: 'Yes. Every track emphasizes building working applications inspired by real-world systems.' },
  { category: 'Careers & Certificate', q: 'Will I receive a certificate after completion?', a: 'Yes. Learners who complete and present their reviewed project receive a verified credential from IST.' },
  { category: 'Admissions & Batches', q: 'Are batches available online as well as on-campus?', a: 'Yes. Both on-campus and live interactive online options are available.' },
];

export default function AdminDashboard({ admin, onLogout, onBackHome }) {
  const {
    courses,
    setCourses,
    projects,
    setProjects,
    projectsHeader,
    setProjectsHeader,
    sectionHeaders,
    setSectionHeaders,
    sectionMeta,
    setSectionMeta,
    outcomes,
    setOutcomes,
    pillars,
    setPillars,
    careers,
    setCareers,
    keyFeatures,
    setKeyFeatures,
    keyFeaturesHeader,
    setKeyFeaturesHeader,
    aiEdge,
    setAiEdge,
    aiEdgeHeader,
    setAiEdgeHeader,
    partners,
    setPartners,
    partnersHeader,
    setPartnersHeader,
    admissionSteps: admissions,
    setAdmissionSteps: setAdmissions,
    faqs,
    setFaqs,
    contactInfo: contact,
    setContactInfo: setContact,
    heroContent: hero,
    setHeroContent: setHero,
  } = useCurriculum();
  const [activeTab, setActiveTab] = useState('overview');
  const [savedNotice, setSavedNotice] = useState('');

  const [newCourse, setNewCourse] = useState({ title: '', category: '', description: '' });
  const [newPartner, setNewPartner] = useState({ name: '', image: '' });
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [courseDraft, setCourseDraft] = useState(courses);
  const [isOrderDirty, setIsOrderDirty] = useState(false);
  const [draggedCourseIdx, setDraggedCourseIdx] = useState(null);
  const [dragOverCourseIdx, setDragOverCourseIdx] = useState(null);
  const [clearedProjects, setClearedProjects] = useState({});
  const [clearedItems, setClearedItems] = useState({});

  useEffect(() => {
    setCourseDraft(courses);
    setIsOrderDirty(false);
  }, [courses]);

  const moveCourse = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= courseDraft.length || fromIdx === toIdx) return;
    setCourseDraft((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, moved);
      return next;
    });
    setIsOrderDirty(true);
  };

  const toggleCourseTrending = (courseId) => {
    setCourseDraft((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, isTrending: c.isTrending === false ? true : false } : c
      )
    );
    setIsOrderDirty(true);
  };

  const saveCourseOrder = () => {
    setCourses(courseDraft);
    setIsOrderDirty(false);
    flashSaved('Course order & visibility saved');
  };

  const resetCourseOrder = () => {
    setCourseDraft(courses);
    setIsOrderDirty(false);
    flashSaved('Unsaved order changes discarded');
  };

  const readPartnerWebp = (file, onLoaded) => {
    if (!file) return;
    const isWebp = file.type === 'image/webp' || file.name.toLowerCase().endsWith('.webp');
    if (!isWebp) {
      showNotice('Only WebP format (.webp) logos are allowed for best quality.', true);
      return;
    }
    if (file.size > 1024 * 1024) {
      showNotice('WebP logo must be 1 MB or smaller.', true);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => onLoaded(reader.result);
      img.onerror = () => showNotice('Could not read the selected WebP logo.', true);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const addPartner = (e) => {
    e.preventDefault();
    if (!newPartner.name.trim()) {
      showNotice('Enter an organisation name before adding.', true);
      return;
    }
    if (!newPartner.image) {
      showNotice('Upload a WebP logo for the new partner.', true);
      return;
    }
    setPartners((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newPartner.name.trim(),
        image: newPartner.image,
      },
    ]);
    setNewPartner({ name: '', image: '' });
    flashSaved('New partner added');
  };

  const clearSlot = (section, idx, item, setter, blankFields, label) => {
    setClearedItems((prev) => ({ ...prev, [`${section}-${idx}`]: item }));
    setter((prev) =>
      prev.map((entry, i) => (i === idx ? { ...entry, ...blankFields } : entry))
    );
    flashSaved(`${label} content cleared`);
  };

  const undoSlot = (section, idx, setter, defaults, label) => {
    const key = `${section}-${idx}`;
    const prevItem = clearedItems[key] || defaults[idx];
    if (!prevItem) return;
    setter((prev) => prev.map((entry, i) => (i === idx ? prevItem : entry)));
    setClearedItems((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    flashSaved(`${label} restored`);
  };

  const renderSectionHeaderEditor = (key) => (
    <div className="mt-4 p-4 bg-surface-tint border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3">
      <div className="sm:col-span-4">
        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
          Section Eyebrow (Caps)
        </label>
        <input
          type="text"
          value={sectionHeaders[key]?.eyebrow || ''}
          onChange={(e) =>
            setSectionHeaders((prev) => ({
              ...prev,
              [key]: { ...prev[key], eyebrow: e.target.value.toUpperCase() },
            }))
          }
          className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold uppercase focus:outline-none focus:border-[#111111]"
        />
      </div>
      <div className="sm:col-span-8">
        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
          Section Heading
        </label>
        <input
          type="text"
          value={sectionHeaders[key]?.title || ''}
          onChange={(e) =>
            setSectionHeaders((prev) => ({
              ...prev,
              [key]: { ...prev[key], title: e.target.value },
            }))
          }
          className="w-full h-9 px-3 bg-white border border-slate-300 text-sm font-semibold focus:outline-none focus:border-[#111111]"
        />
      </div>
    </div>
  );

  const REQUIRED_IMAGE_WIDTH = 1280;
  const REQUIRED_IMAGE_HEIGHT = 720;

  const showNotice = (message, isError = false) => {
    setSavedNotice({ message, isError });
    setTimeout(() => setSavedNotice(''), isError ? 4000 : 2500);
  };

  const flashSaved = (label) => {
    showNotice(`${label} updated for this session.`, false);
  };

  const handleProjectImageUpload = (projectId, file) => {
    if (!file) return;
    const isWebp = file.type === 'image/webp' || file.name.toLowerCase().endsWith('.webp');
    if (!isWebp) {
      showNotice('Only WebP format (.webp) images are allowed.', true);
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showNotice('WebP image must be 2 MB or smaller.', true);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        if (img.width !== REQUIRED_IMAGE_WIDTH || img.height !== REQUIRED_IMAGE_HEIGHT) {
          showNotice(
            `Required image size: ${REQUIRED_IMAGE_WIDTH}×${REQUIRED_IMAGE_HEIGHT} px (uploaded ${img.width}×${img.height} px).`,
            true
          );
          return;
        }
        setProjects((prev) =>
          prev.map((p) => (p.id === projectId ? { ...p, image: dataUrl } : p))
        );
        flashSaved('Project image');
      };
      img.onerror = () => {
        showNotice('Could not read the selected WebP image.', true);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const addCourse = (e) => {
    e.preventDefault();
    if (!newCourse.title.trim() || !newCourse.category.trim()) return;
    setCourses((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: newCourse.title.trim(),
        category: newCourse.category.trim(),
        description: newCourse.description.trim() || 'Practical hands-on course at IIT Academy.',
        isTrending: true,
      },
    ]);
    setNewCourse({ title: '', category: '', description: '' });
    flashSaved('Course');
  };

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];
  const todayLabel = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col lg:flex-row">
      {/* Left Deep Crimson Architectural Sidebar */}
      <aside
        className="relative lg:w-64 lg:shrink-0 text-white flex flex-col lg:sticky lg:top-0 lg:h-screen overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(112, 16, 16, 0.88) 0%, rgba(142, 22, 22, 0.78) 55%, rgba(92, 12, 12, 0.90) 100%), url('/admin-red-bg.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'right bottom',
        }}
      >
        {/* Minimal Brand Header */}
        <div className="p-4">
          <button
            type="button"
            onClick={() => {
              setActiveTab('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white shadow-sm flex items-center gap-2.5 text-left cursor-pointer"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                stroke="#111111"
                strokeWidth="2.2"
                fill="#FEF2F2"
              />
              <path
                d="M18 3V18M18 18L31 10.5M18 18L5 10.5M18 18V33"
                stroke="#D32F2F"
                strokeWidth="1.5"
              />
              <circle cx="18" cy="18" r="3" fill="#D32F2F" />
            </svg>
            <div className="leading-tight">
              <div className="text-xs font-extrabold tracking-tight text-[#111111] uppercase">
                IIT Academy
              </div>
              <div className="font-mono text-[9px] tracking-widest text-brand uppercase">
                Admin Portal
              </div>
            </div>
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav
          aria-label="Admin sections"
          className="flex-1 px-3 py-2 flex lg:flex-col overflow-x-auto lg:overflow-y-auto gap-0.5"
        >
          <p className="hidden lg:block px-3 pt-1 pb-1.5 text-[10px] font-mono font-semibold uppercase tracking-widest text-white/60">
            Start here
          </p>
          {NAV_ITEMS.slice(0, 1).map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative shrink-0 lg:w-full px-3.5 py-2.5 rounded-lg flex items-center gap-2.5 text-xs font-semibold text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-brand shadow-sm'
                    : 'text-white/85 hover:bg-white/12 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}

          <p className="hidden lg:block px-3 pt-5 pb-1.5 text-[10px] font-mono font-semibold uppercase tracking-widest text-white/60">
            Website pages
          </p>
          {NAV_ITEMS.slice(1, 4).map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative shrink-0 lg:w-full px-3.5 py-2.5 rounded-lg flex items-center gap-2.5 text-xs font-semibold text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-brand shadow-sm'
                    : 'text-white/85 hover:bg-white/12 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}

          <p className="hidden lg:block px-3 pt-5 pb-1.5 text-[10px] font-mono font-semibold uppercase tracking-widest text-white/60">
            Home sections
          </p>
          {NAV_ITEMS.slice(4).map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative shrink-0 lg:w-full px-3.5 py-2.5 rounded-lg flex items-center gap-2.5 text-xs font-semibold text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-brand shadow-sm'
                    : 'text-white/85 hover:bg-white/12 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Public Site Link */}
        <div className="hidden lg:block p-3 border-t border-white/15">
          <button
            type="button"
            onClick={onBackHome}
            className="w-full px-3.5 py-2.5 rounded-lg flex items-center gap-2.5 text-xs font-semibold text-white/90 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>View public site</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Slim White Header Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-5 sm:px-8 flex items-center justify-between gap-4">
          <h1 className="text-lg sm:text-xl font-bold text-[#111111] tracking-tight truncate">
            {activeNav.label}
          </h1>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#FEF2F2] border border-red-200 text-brand text-xs font-bold flex items-center justify-center uppercase">
                {(admin.email || 'A').charAt(0)}
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-[#111111]">{admin.email}</p>
                <p className="text-[10px] text-slate-400">Admin</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onBackHome}
              className="lg:hidden px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              View Site
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:border-brand hover:text-brand text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace Body */}
        <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">
          {/* Status Toast */}
          {savedNotice && (
            <div
              role={savedNotice.isError ? 'alert' : 'status'}
              className={`mb-5 px-4 py-2.5 rounded-xl border text-xs flex items-center gap-2 ${
                savedNotice.isError
                  ? 'bg-red-50 border-red-200 text-brand'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${savedNotice.isError ? 'text-brand' : 'text-emerald-600'}`}
                aria-hidden="true"
              />
              <span>{typeof savedNotice === 'string' ? savedNotice : savedNotice.message}</span>
            </div>
          )}

          {/* Right Active Section Panel */}
          <div className={activeTab === 'overview' ? '' : 'bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm'}>
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Deep Crimson Architectural Welcome Banner */}
                <div
                  className="relative overflow-hidden rounded-2xl p-7 sm:p-8 shadow-sm text-white"
                  style={{
                    backgroundImage:
                      "linear-gradient(95deg, rgba(112, 16, 16, 0.85) 0%, rgba(142, 22, 22, 0.45) 55%, rgba(142, 22, 22, 0.15) 100%), url('/admin-red-bg.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'right center',
                  }}
                >
                  <div className="relative z-10">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-white/75">
                      Overview · {todayLabel}
                    </p>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      Good to see you, Admin
                    </h2>
                    <p className="mt-1 text-sm text-white/85">
                      Manage every section and live course on the IIT Academy website.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('courses');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-brand text-xs font-bold transition-colors cursor-pointer shadow-sm"
                      >
                        + Add course
                      </button>
                      <button
                        type="button"
                        onClick={onBackHome}
                        className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm text-xs font-bold transition-colors cursor-pointer"
                      >
                        View public site
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4 Clean Uniform White KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { tab: 'courses', label: 'Total courses', count: courses.length, sub: 'Trending grid + reel', icon: BookOpen },
                    { tab: 'projects', label: 'Total projects', count: projects.length, sub: '50/50 spotlight · WebP', icon: FolderGit2 },
                    { tab: 'careers', label: 'Career roles', count: careers.length, sub: 'Isometric layers', icon: Briefcase },
                    { tab: 'faq', label: 'Total FAQs', count: faqs.length, sub: '4 categories', icon: HelpCircle },
                  ].map(({ tab, label, count, sub, icon: Icon }) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="group rounded-2xl bg-white border border-slate-200 hover:border-brand p-5 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer shadow-sm"
                    >
                      <div>
                        <p className="text-xs text-slate-500 font-medium">{label}</p>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-[#111111]">{count}</p>
                        <p className="mt-1 text-[11px] text-slate-400">{sub}</p>
                      </div>
                      <span className="w-10 h-10 rounded-xl bg-[#FEF2F2] text-brand flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>

                {/* Quick Jump Section Strip (All 12 Home Sections) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {[
                    { num: 1, tab: 'hero', title: 'Hero', sub: 'Headline, buttons & marquee' },
                    { num: 2, tab: 'courses', title: 'Courses', sub: 'Trending grid + curved reel' },
                    { num: 3, tab: 'key-features', title: 'Key Features', sub: '6 pillars & CTA card' },
                    { num: 4, tab: 'projects', title: 'Projects', sub: '50/50 spotlight & WebP' },
                    { num: 5, tab: 'outcomes', title: 'Outcomes', sub: '4 rounded photo cards' },
                    { num: 6, tab: 'why-iit', title: 'Why IIT', sub: 'Asymmetric bento grid' },
                    { num: 7, tab: 'ai-edge', title: 'AI Edge', sub: '4 cards & tools marquee' },
                    { num: 8, tab: 'careers', title: 'Careers', sub: 'Isometric roles & skills' },
                    { num: 9, tab: 'partners', title: 'Partners', sub: `${partners.length} IST organisations` },
                    { num: 10, tab: 'admissions', title: 'Admissions', sub: 'Orbital panel, steps & form' },
                    { num: 11, tab: 'faq', title: 'FAQ', sub: '4 categories & callback CTA' },
                    { num: 12, tab: 'contact', title: 'Footer & Contact', sub: 'Address, phone & socials' },
                  ].map((tile) => (
                    <button
                      key={tile.tab}
                      type="button"
                      onClick={() => {
                        setActiveTab(tile.tab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="rounded-xl bg-white border border-slate-200 hover:border-brand p-4 text-left flex items-start gap-3 transition-colors cursor-pointer"
                    >
                      <span className="w-6 h-6 rounded-md bg-[#FEF2F2] text-brand text-[11px] font-mono font-bold flex items-center justify-center shrink-0">
                        {tile.num}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#111111] truncate">{tile.title}</p>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">{tile.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Live Home Page Content Snapshot */}
                <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-sm font-bold text-[#111111]">
                        Home Page Content Snapshot
                      </h3>
                      <p className="text-xs text-slate-500">
                        Live preview of what visitors currently see across the entire homepage.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="text-xs font-semibold text-brand hover:text-brand-dark cursor-pointer self-start sm:self-auto"
                    >
                      Open Live Site →
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-surface-tint border border-slate-200">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-brand font-semibold">
                        {hero.eyebrow}
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-[#111111]">
                        {hero.headlineTop} {hero.headlineLine2Prefix} {hero.headlineHighlight}
                      </p>
                      <p className="mt-1 text-slate-600">
                        Buttons: <strong>{hero.primaryBtn}</strong> · <strong>{hero.secondaryBtn}</strong>
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-surface-tint border border-slate-200">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                        Live Homepage Sections
                      </p>
                      <p className="mt-1.5 text-slate-700 leading-relaxed">
                        <strong>{courses.length}</strong> Trending logo tiles &amp; curved reel<br />
                        <strong>6</strong> Key Features · <strong>4</strong> AI Edge cards · <strong>21</strong> IST Partners<br />
                        <strong>{projects.length}</strong> projects · <strong>{outcomes.length}</strong> outcomes · <strong>{pillars.length}</strong> pillars
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-surface-tint border border-slate-200">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                        Campus Contact
                      </p>
                      <p className="mt-1.5 text-slate-700 leading-relaxed">
                        <strong>{contact.company}</strong><br />
                        {contact.addressLine1}, {contact.addressLine2}<br />
                        {contact.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'masterclass' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#111111]">Masterclass Page</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Manages the dedicated <strong>Masterclass / Workshops</strong> page linked from the main navbar. Visitors can browse free weekend sessions and live coding walkthroughs.
                </p>
                <div className="p-4 bg-surface-tint border border-slate-200 text-xs text-slate-600">
                  Route: <code className="font-mono text-[#111111]">?page=workshops</code> · Component: <code className="font-mono text-[#111111]">WorkshopsPage.jsx</code>
                </div>
              </div>
            )}

            {activeTab === 'corporate' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#111111]">Corporate Page</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Manages the dedicated <strong>Corporate Training</strong> page linked from the main navbar for company upskilling and team workshop enquiries.
                </p>
                <div className="p-4 bg-surface-tint border border-slate-200 text-xs text-slate-600">
                  Route: <code className="font-mono text-[#111111]">?page=corporate</code> · Component: <code className="font-mono text-[#111111]">CorporatePage.jsx</code>
                </div>
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#111111]">Resources Menu</h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Covers the links inside the navbar <strong>Resources</strong> dropdown (free learning experiences, curriculum search, syllabus explorer, and workshops).
                </p>
                <div className="p-4 bg-surface-tint border border-slate-200 text-xs text-slate-600">
                  Managed in: <code className="font-mono text-[#111111]">Header.jsx</code>
                </div>
              </div>
            )}

            {activeTab === 'hero' && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-lg font-bold text-[#111111]">Hero Section</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Every visible element on the hero banner is editable below.
                  </p>
                </div>

                {/* Eyebrow & Headline */}
                <div className="space-y-4 pt-2 border-t border-slate-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
                    Headline &amp; Tagline
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Eyebrow Tagline
                    </label>
                    <input
                      type="text"
                      value={hero.eyebrow}
                      onChange={(e) =>
                        setHero((prev) => ({ ...prev, eyebrow: e.target.value.toUpperCase() }))
                      }
                      className="w-full h-10 px-3 border border-slate-300 text-sm uppercase focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Headline (Line 1)
                    </label>
                    <input
                      type="text"
                      value={hero.headlineTop}
                      onChange={(e) => setHero((prev) => ({ ...prev, headlineTop: e.target.value }))}
                      className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-4">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Headline (Line 2 Prefix)
                      </label>
                      <input
                        type="text"
                        value={hero.headlineLine2Prefix}
                        onChange={(e) => setHero((prev) => ({ ...prev, headlineLine2Prefix: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Headline Highlight (Red)
                      </label>
                      <input
                        type="text"
                        value={hero.headlineHighlight}
                        onChange={(e) => setHero((prev) => ({ ...prev, headlineHighlight: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                </div>

                {/* Subheadline & Company Line */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
                    Subheadline &amp; Location
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Subheadline Lead (Bold)
                    </label>
                    <input
                      type="text"
                      value={hero.sublineLead}
                      onChange={(e) => setHero((prev) => ({ ...prev, sublineLead: e.target.value }))}
                      className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Subheadline Description
                    </label>
                    <input
                      type="text"
                      value={hero.sublineBody}
                      onChange={(e) => setHero((prev) => ({ ...prev, sublineBody: e.target.value }))}
                      className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={hero.companyName}
                        onChange={(e) => setHero((prev) => ({ ...prev, companyName: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Location Suffix
                      </label>
                      <input
                        type="text"
                        value={hero.locationSuffix}
                        onChange={(e) => setHero((prev) => ({ ...prev, locationSuffix: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                </div>

                {/* Buttons & Marquee */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
                    Buttons &amp; Scrolling Label
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Primary Button Label
                      </label>
                      <input
                        type="text"
                        value={hero.primaryBtn}
                        onChange={(e) => setHero((prev) => ({ ...prev, primaryBtn: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Primary Button Link
                      </label>
                      <input
                        type="text"
                        value={hero.primaryBtnLink}
                        onChange={(e) => setHero((prev) => ({ ...prev, primaryBtnLink: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Secondary Button Label
                      </label>
                      <input
                        type="text"
                        value={hero.secondaryBtn}
                        onChange={(e) => setHero((prev) => ({ ...prev, secondaryBtn: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Secondary Button Link
                      </label>
                      <input
                        type="text"
                        value={hero.secondaryBtnLink}
                        onChange={(e) => setHero((prev) => ({ ...prev, secondaryBtnLink: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Scrolling Marquee Label
                    </label>
                    <input
                      type="text"
                      value={hero.marqueeLabel}
                      onChange={(e) =>
                        setHero((prev) => ({ ...prev, marqueeLabel: e.target.value.toUpperCase() }))
                      }
                      className="w-full h-10 px-3 border border-slate-300 text-sm uppercase focus:outline-none focus:border-[#111111]"
                    />
                    <p className="mt-1 text-[11px] text-slate-400">
                      Marquee items automatically pull from the <strong>Courses</strong> tab ({courses.length} courses).
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => flashSaved('Hero section')}
                  className="px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Hero
                </button>
              </div>
            )}

            {activeTab === 'trending-courses' && (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Top Trending Courses ({courseDraft.filter((c) => c.isTrending !== false).length} visible)
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Drag rows or use Up/Down arrows to set the exact display order, and toggle Trending visibility for the homepage logo grid. Click <span className="font-semibold text-[#111111]">Save Order</span> to publish.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={resetCourseOrder}
                      disabled={!isOrderDirty}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 bg-white hover:border-[#111111] disabled:opacity-40 text-[11px] font-semibold text-slate-700 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                    <button
                      type="button"
                      onClick={saveCourseOrder}
                      disabled={!isOrderDirty}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-brand hover:bg-brand-dark disabled:opacity-40 text-[11px] font-bold text-white cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Save className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Save Order</span>
                    </button>
                  </div>
                </div>

                {isOrderDirty && (
                  <p className="mt-3 text-xs font-semibold text-brand">
                    You have unsaved ordering or visibility changes. Click Save Order to update the homepage.
                  </p>
                )}

                <div className="mt-4 divide-y divide-slate-200 border border-slate-200">
                  {courseDraft.map((course, idx) => {
                    const isTrending = course.isTrending !== false;
                    const isDragTarget = dragOverCourseIdx === idx && draggedCourseIdx !== idx;
                    return (
                      <div
                        key={course.id}
                        draggable
                        onDragStart={(e) => {
                          setDraggedCourseIdx(idx);
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          if (dragOverCourseIdx !== idx) setDragOverCourseIdx(idx);
                        }}
                        onDragLeave={() => {
                          if (dragOverCourseIdx === idx) setDragOverCourseIdx(null);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (draggedCourseIdx !== null && draggedCourseIdx !== idx) {
                            moveCourse(draggedCourseIdx, idx);
                          }
                          setDraggedCourseIdx(null);
                          setDragOverCourseIdx(null);
                        }}
                        onDragEnd={() => {
                          setDraggedCourseIdx(null);
                          setDragOverCourseIdx(null);
                        }}
                        className={`p-3.5 flex items-center justify-between gap-3 text-sm transition-colors ${
                          isDragTarget
                            ? 'bg-accent-soft border-t-2 border-t-accent'
                            : draggedCourseIdx === idx
                            ? 'opacity-50 bg-slate-50'
                            : !isTrending
                            ? 'bg-slate-50/70'
                            : 'bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            title="Drag to reorder"
                            className="text-slate-400 hover:text-brand cursor-grab active:cursor-grabbing shrink-0"
                            aria-hidden="true"
                          >
                            <GripVertical className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className={`font-semibold truncate ${isTrending ? 'text-[#111111]' : 'text-slate-400 line-through'}`}>
                              <span className="font-mono text-xs text-brand mr-2 no-underline inline-block">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {course.title}
                            </p>
                            <p className="text-xs text-slate-500">{course.category}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleCourseTrending(course.id)}
                            title={isTrending ? 'Shown in Top Trending Courses — click to hide' : 'Hidden from Top Trending Courses — click to show'}
                            aria-pressed={isTrending}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer transition-colors ${
                              isTrending
                                ? 'bg-accent text-[#111111]'
                                : 'border border-slate-300 bg-white text-slate-500 hover:text-[#111111]'
                            }`}
                          >
                            <Star className={`w-3 h-3 ${isTrending ? 'fill-current' : ''}`} aria-hidden="true" />
                            <span className="hidden sm:inline">{isTrending ? 'Trending' : 'Hidden'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => moveCourse(idx, idx - 1)}
                            disabled={idx === 0}
                            aria-label={`Move ${course.title} up`}
                            title="Move up"
                            className="p-1.5 border border-slate-200 bg-white text-slate-600 hover:text-[#111111] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveCourse(idx, idx + 1)}
                            disabled={idx === courseDraft.length - 1}
                            aria-label={`Move ${course.title} down`}
                            title="Move down"
                            className="p-1.5 border border-slate-200 bg-white text-slate-600 hover:text-[#111111] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Courses ({courses.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Add, edit, or delete courses — changes sync live to the Hero marquee, Trending Courses logo grid, Curved Gallery reel, and Enquiry dropdown.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCourses(IST_COURSES);
                      flashSaved('Default courses restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>

                {renderSectionHeaderEditor('courses')}

                <form onSubmit={addCourse} className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 pb-6 border-b border-slate-200">
                  <input
                    type="text"
                    placeholder="Course title"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse((p) => ({ ...p, title: e.target.value }))}
                    className="sm:col-span-4 h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={newCourse.category}
                    onChange={(e) => setNewCourse((p) => ({ ...p, category: e.target.value }))}
                    className="sm:col-span-3 h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    type="text"
                    placeholder="Short description"
                    value={newCourse.description}
                    onChange={(e) => setNewCourse((p) => ({ ...p, description: e.target.value }))}
                    className="sm:col-span-3 h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 h-10 bg-brand hover:bg-brand-dark text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </form>

                <div className="mt-4 divide-y divide-slate-200 border border-slate-200">
                  {courses.map((course, idx) => {
                    const isEditing = editingCourseId === course.id;
                    return (
                      <div key={course.id} className="p-3.5 space-y-2">
                        {isEditing ? (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                            <input
                              type="text"
                              value={course.title}
                              onChange={(e) =>
                                setCourses((prev) =>
                                  prev.map((c) => (c.id === course.id ? { ...c, title: e.target.value } : c))
                                )
                              }
                              className="sm:col-span-4 h-9 px-3 border border-slate-300 text-sm"
                            />
                            <input
                              type="text"
                              value={course.category}
                              onChange={(e) =>
                                setCourses((prev) =>
                                  prev.map((c) =>
                                    c.id === course.id ? { ...c, category: e.target.value.toUpperCase() } : c
                                  )
                                )
                              }
                              className="sm:col-span-3 h-9 px-3 border border-slate-300 text-xs uppercase font-semibold"
                            />
                            <input
                              type="text"
                              value={course.description}
                              onChange={(e) =>
                                setCourses((prev) =>
                                  prev.map((c) => (c.id === course.id ? { ...c, description: e.target.value } : c))
                                )
                              }
                              className="sm:col-span-3 h-9 px-3 border border-slate-300 text-sm"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCourseId(null);
                                flashSaved('Course');
                              }}
                              className="sm:col-span-2 h-9 bg-[#111111] hover:bg-brand text-white text-xs font-semibold cursor-pointer"
                            >
                              Done
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between gap-4 text-sm">
                            <div className="min-w-0">
                              <p className="font-semibold text-[#111111] truncate">
                                <span className="font-mono text-xs text-brand mr-2">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                {course.title}
                              </p>
                              <p className="text-xs text-slate-500">{course.category}</p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => setEditingCourseId(course.id)}
                                className="px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-[#111111] cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setCourses((prev) => prev.filter((c) => c.id !== course.id));
                                  flashSaved('Course list');
                                }}
                                aria-label={`Delete ${course.title}`}
                                className="p-2 text-slate-400 hover:text-brand cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'projects' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Projects ({projects.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit content directly or click the clear icon to wipe a slot’s text.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProjects(DEFAULT_PROJECTS);
                      setClearedProjects({});
                      flashSaved('Default projects restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>

                {/* Section Heading Controls */}
                <div className="mt-4 p-4 bg-surface-tint border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Section Eyebrow (Caps)
                    </label>
                    <input
                      type="text"
                      value={projectsHeader.eyebrow}
                      onChange={(e) =>
                        setProjectsHeader((prev) => ({
                          ...prev,
                          eyebrow: e.target.value.toUpperCase(),
                        }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold uppercase focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Section Heading
                    </label>
                    <input
                      type="text"
                      value={projectsHeader.title}
                      onChange={(e) =>
                        setProjectsHeader((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-sm font-semibold focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Header Button Label
                    </label>
                    <input
                      type="text"
                      value={projectsHeader.ctaBtn ?? 'Talk to our team'}
                      onChange={(e) =>
                        setProjectsHeader((prev) => ({ ...prev, ctaBtn: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Image Caption Hint
                    </label>
                    <input
                      type="text"
                      value={projectsHeader.imageHint ?? 'Click image to inspect architecture details'}
                      onChange={(e) =>
                        setProjectsHeader((prev) => ({ ...prev, imageHint: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Card Details Link Label
                    </label>
                    <input
                      type="text"
                      value={projectsHeader.viewDetailsLabel ?? 'View details'}
                      onChange={(e) =>
                        setProjectsHeader((prev) => ({ ...prev, viewDetailsLabel: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Modal Action Button Label
                    </label>
                    <input
                      type="text"
                      value={projectsHeader.modalCtaBtn ?? 'Ask about this build'}
                      onChange={(e) =>
                        setProjectsHeader((prev) => ({ ...prev, modalCtaBtn: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {projects.map((proj, idx) => (
                    <div key={proj.id} className="p-4 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="w-16 h-11 object-contain bg-surface-tint border border-slate-200 shrink-0"
                          />
                          <span className="font-mono text-xs font-bold text-brand">{proj.num}</span>
                          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-[#111111] cursor-pointer transition-colors">
                            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Upload WebP</span>
                            <input
                              type="file"
                              accept="image/webp,.webp"
                              className="hidden"
                              onChange={(e) => {
                                handleProjectImageUpload(proj.id, e.target.files?.[0]);
                                e.target.value = '';
                              }}
                            />
                          </label>
                          <span className="hidden sm:inline font-mono text-[10px] text-slate-400">
                            WebP · 1280×720 px
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {(clearedProjects[proj.id] || !proj.title.trim()) && (
                            <button
                              type="button"
                              onClick={() => {
                                const prevItem =
                                  clearedProjects[proj.id] ||
                                  DEFAULT_PROJECTS.find((d) => d.id === proj.id);
                                if (!prevItem) return;
                                setProjects((prev) =>
                                  prev.map((p, i) => (i === idx ? prevItem : p))
                                );
                                setClearedProjects((prev) => {
                                  const next = { ...prev };
                                  delete next[proj.id];
                                  return next;
                                });
                                flashSaved('Project restored');
                              }}
                              title="Undo clear / restore default"
                              aria-label={`Undo clear for project ${proj.num}`}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 hover:border-slate-400 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Undo</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setClearedProjects((prev) => ({ ...prev, [proj.id]: proj }));
                              setProjects((prev) =>
                                prev.map((p, i) =>
                                  i === idx ? { ...p, title: '', category: '', description: '', details: '' } : p
                                )
                              );
                              flashSaved('Project content cleared');
                            }}
                            title="Clear content"
                            aria-label={`Clear content for project ${proj.num}`}
                            className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Title
                          </label>
                          <input
                            type="text"
                            placeholder="Project title"
                            value={proj.title}
                            onChange={(e) =>
                              setProjects((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p))
                              )
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Category
                          </label>
                          <input
                            type="text"
                            placeholder="Category"
                            value={proj.category}
                            onChange={(e) =>
                              setProjects((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, category: e.target.value } : p))
                              )
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Short Description
                        </label>
                        <input
                          type="text"
                          placeholder="Short description"
                          value={proj.description}
                          onChange={(e) =>
                            setProjects((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, description: e.target.value } : p))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Full Details (shown on page &amp; modal)
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Detailed learning summary"
                          value={proj.details || ''}
                          onChange={(e) =>
                            setProjects((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, details: e.target.value } : p))
                            )
                          }
                          className="w-full p-2.5 border border-slate-300 text-xs text-slate-700 leading-relaxed focus:outline-none focus:border-[#111111]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => flashSaved('Projects')}
                  className="mt-4 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Projects
                </button>
              </div>
            )}

            {activeTab === 'outcomes' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Outcomes ({outcomes.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit content directly or click the clear icon to wipe a slot’s text.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOutcomes(DEFAULT_OUTCOMES);
                      flashSaved('Default outcomes restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>
                {renderSectionHeaderEditor('outcomes')}
                {outcomes.map((item, idx) => (
                  <div key={item.num} className="p-4 border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-brand">{item.num} · {item.label}</span>
                      <div className="flex items-center gap-1">
                        {(clearedItems[`outcomes-${idx}`] || !item.title.trim()) && (
                          <button
                            type="button"
                            onClick={() => undoSlot('outcomes', idx, setOutcomes, DEFAULT_OUTCOMES, 'Outcome')}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 hover:border-slate-400 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Undo</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            clearSlot(
                              'outcomes',
                              idx,
                              item,
                              setOutcomes,
                              { label: '', title: '', description: '', deliverable: '', proof: '' },
                              'Outcome'
                            )
                          }
                          title="Clear content"
                          aria-label={`Clear content for outcome ${item.num}`}
                          className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Tab Label (Caps)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. BUILD"
                          value={item.label || ''}
                          onChange={(e) =>
                            setOutcomes((prev) =>
                              prev.map((o, i) => (i === idx ? { ...o, label: e.target.value } : o))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs uppercase font-semibold"
                        />
                      </div>
                      <div className="sm:col-span-8">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Title
                        </label>
                        <input
                          type="text"
                          placeholder="Outcome title"
                          value={item.title}
                          onChange={(e) =>
                            setOutcomes((prev) =>
                              prev.map((o, i) => (i === idx ? { ...o, title: e.target.value } : o))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Description
                      </label>
                      <input
                        type="text"
                        placeholder="Outcome description"
                        value={item.description}
                        onChange={(e) =>
                          setOutcomes((prev) =>
                            prev.map((o, i) => (i === idx ? { ...o, description: e.target.value } : o))
                          )
                        }
                        className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Deliverable
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Deployed Live Project"
                          value={item.deliverable || ''}
                          onChange={(e) =>
                            setOutcomes((prev) =>
                              prev.map((o, i) => (i === idx ? { ...o, deliverable: e.target.value } : o))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs font-semibold text-[#111111]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Proof Standard
                        </label>
                        <input
                          type="text"
                          placeholder="How this outcome is verified"
                          value={item.proof || ''}
                          onChange={(e) =>
                            setOutcomes((prev) =>
                              prev.map((o, i) => (i === idx ? { ...o, proof: e.target.value } : o))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => flashSaved('Outcomes')}
                  className="px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Outcomes
                </button>
              </div>
            )}

            {activeTab === 'why-iit' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Why IIT Pillars ({pillars.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit content directly or click the clear icon to wipe a slot’s text.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPillars(DEFAULT_PILLARS);
                      flashSaved('Default Why IIT pillars restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>
                {renderSectionHeaderEditor('whyIit')}
                <div className="p-4 bg-surface-tint border border-slate-200">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Section Subtitle
                  </label>
                  <input
                    type="text"
                    value={sectionMeta.whyIitSubtitle || ''}
                    onChange={(e) =>
                      setSectionMeta((prev) => ({ ...prev, whyIitSubtitle: e.target.value }))
                    }
                    className="w-full h-9 px-3 bg-white border border-slate-300 text-xs text-slate-700"
                  />
                </div>
                {pillars.map((item, idx) => (
                  <div key={item.num} className="p-4 border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-brand">{item.num}</span>
                      <div className="flex items-center gap-1">
                        {(clearedItems[`pillars-${idx}`] || !item.title.trim()) && (
                          <button
                            type="button"
                            onClick={() => undoSlot('pillars', idx, setPillars, DEFAULT_PILLARS, 'Pillar')}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 hover:border-slate-400 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Undo</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            clearSlot('pillars', idx, item, setPillars, { title: '', description: '' }, 'Pillar')
                          }
                          title="Clear content"
                          aria-label={`Clear content for pillar ${item.num}`}
                          className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="text"
                      placeholder="Pillar title"
                      value={item.title}
                      onChange={(e) =>
                        setPillars((prev) =>
                          prev.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p))
                        )
                      }
                      className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      placeholder="Pillar description"
                      value={item.description}
                      onChange={(e) =>
                        setPillars((prev) =>
                          prev.map((p, i) => (i === idx ? { ...p, description: e.target.value } : p))
                        )
                      }
                      className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                    />

                    {/* Card-Specific Bento Visual Fields */}
                    {idx === 0 && (
                      <div className="pt-2 border-t border-slate-100">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Workflow Pipeline Stages (comma-separated)
                        </label>
                        <input
                          type="text"
                          placeholder="Spec, Build, Review, Ship"
                          value={item.stages ?? 'Spec, Build, Review, Ship'}
                          onChange={(e) =>
                            setPillars((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, stages: e.target.value } : p))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs"
                        />
                      </div>
                    )}

                    {idx === 1 && (
                      <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-8">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Terminal Line 1
                          </label>
                          <input
                            type="text"
                            value={item.terminalLine1 ?? '$ npm run build'}
                            onChange={(e) =>
                              setPillars((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, terminalLine1: e.target.value } : p))
                              )
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-xs font-mono"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Status 1
                          </label>
                          <input
                            type="text"
                            value={item.terminalStatus1 ?? '✓ passed'}
                            onChange={(e) =>
                              setPillars((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, terminalStatus1: e.target.value } : p))
                              )
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-xs font-mono"
                          />
                        </div>
                        <div className="sm:col-span-8">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Terminal Line 2
                          </label>
                          <input
                            type="text"
                            value={item.terminalLine2 ?? '$ git push origin main'}
                            onChange={(e) =>
                              setPillars((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, terminalLine2: e.target.value } : p))
                              )
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-xs font-mono"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Status 2
                          </label>
                          <input
                            type="text"
                            value={item.terminalStatus2 ?? 'live'}
                            onChange={(e) =>
                              setPillars((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, terminalStatus2: e.target.value } : p))
                              )
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-xs font-mono"
                          />
                        </div>
                      </div>
                    )}

                    {idx === 2 && (
                      <div className="pt-2 border-t border-slate-100">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Verification Checklist (comma-separated)
                        </label>
                        <input
                          type="text"
                          placeholder="Working application code, Architecture & code review, Live demo verification"
                          value={
                            item.checklist ??
                            'Working application code, Architecture & code review, Live demo verification'
                          }
                          onChange={(e) =>
                            setPillars((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, checklist: e.target.value } : p))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs"
                        />
                      </div>
                    )}

                    {idx === 3 && (
                      <div className="pt-2 border-t border-slate-100">
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Mentor Feedback Cards (format: Tag: Text, comma-separated)
                        </label>
                        <input
                          type="text"
                          placeholder="Design: Architecture walkthroughs, Debug: Live problem solving, Review: Practical code feedback"
                          value={
                            item.chips ??
                            'Design: Architecture walkthroughs, Debug: Live problem solving, Review: Practical code feedback'
                          }
                          onChange={(e) =>
                            setPillars((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, chips: e.target.value } : p))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs"
                        />
                      </div>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => flashSaved('Why IIT')}
                  className="px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Why IIT
                </button>
              </div>
            )}

            {activeTab === 'careers' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Career Roles ({careers.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit content directly or click the clear icon to wipe a slot’s text.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCareers(DEFAULT_CAREERS);
                      flashSaved('Default career roles restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>
                {renderSectionHeaderEditor('careers')}
                <div className="mt-3 p-4 bg-surface-tint border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Footer Note
                    </label>
                    <input
                      type="text"
                      value={sectionMeta.careersNote || ''}
                      onChange={(e) =>
                        setSectionMeta((prev) => ({ ...prev, careersNote: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs text-slate-700"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Courses Prefix Label
                    </label>
                    <input
                      type="text"
                      value={sectionMeta.careersCoursesLabel ?? 'Courses:'}
                      onChange={(e) =>
                        setSectionMeta((prev) => ({ ...prev, careersCoursesLabel: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Button Label
                    </label>
                    <input
                      type="text"
                      value={sectionMeta.careersCta || ''}
                      onChange={(e) =>
                        setSectionMeta((prev) => ({ ...prev, careersCta: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {careers.map((role, idx) => (
                    <div key={`career-${idx}`} className="p-4 border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-bold text-brand">
                          {String(idx + 1).padStart(2, '0')} · Isometric Layer
                        </span>
                        <div className="flex items-center gap-1">
                          {(clearedItems[`careers-${idx}`] || !role.title.trim()) && (
                            <button
                              type="button"
                              onClick={() => undoSlot('careers', idx, setCareers, DEFAULT_CAREERS, 'Career')}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 hover:border-slate-400 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Undo</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              clearSlot(
                                'careers',
                                idx,
                                role,
                                setCareers,
                                { title: '', note: '', skills: '' },
                                'Career'
                              )
                            }
                            title="Clear content"
                            aria-label={`Clear content for career ${idx + 1}`}
                            className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div className="sm:col-span-6">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Role Title
                          </label>
                          <input
                            type="text"
                            placeholder="Role title"
                            value={role.title || ''}
                            onChange={(e) =>
                              setCareers((prev) =>
                                prev.map((r, i) => (i === idx ? { ...r, title: e.target.value } : r))
                              )
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Slab Color
                          </label>
                          <select
                            value={role.color || 'red'}
                            onChange={(e) =>
                              setCareers((prev) =>
                                prev.map((r, i) => (i === idx ? { ...r, color: e.target.value } : r))
                              )
                            }
                            className="w-full h-9 px-2.5 bg-white border border-slate-300 text-xs font-medium text-slate-700"
                          >
                            <option value="red">Red</option>
                            <option value="black">Black</option>
                            <option value="crimson">Crimson</option>
                            <option value="slate">Slate</option>
                            <option value="bright-red">Bright Red</option>
                            <option value="charcoal">Charcoal</option>
                          </select>
                        </div>
                        <div className="sm:col-span-3">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Slab Icon
                          </label>
                          <select
                            value={role.icon || 'layers'}
                            onChange={(e) =>
                              setCareers((prev) =>
                                prev.map((r, i) => (i === idx ? { ...r, icon: e.target.value } : r))
                              )
                            }
                            className="w-full h-9 px-2.5 bg-white border border-slate-300 text-xs font-medium text-slate-700"
                          >
                            <option value="layers">Layers</option>
                            <option value="server">Server</option>
                            <option value="database">Database</option>
                            <option value="palette">Design Palette</option>
                            <option value="smartphone">Mobile</option>
                            <option value="shield">QA Shield</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Short Description
                        </label>
                        <input
                          type="text"
                          placeholder="Short description"
                          value={role.note || ''}
                          onChange={(e) =>
                            setCareers((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, note: e.target.value } : r))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Focus Skill Chips (comma-separated)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Frontend UI, REST APIs, Databases, Deployment"
                          value={role.skills || ''}
                          onChange={(e) =>
                            setCareers((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, skills: e.target.value } : r))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Relevant Courses (optional, comma-separated — leave blank to auto-match)
                        </label>
                        <input
                          type="text"
                          placeholder="Auto-matched from your Courses list when blank"
                          value={role.courses || ''}
                          onChange={(e) =>
                            setCareers((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, courses: e.target.value } : r))
                            )
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => flashSaved('Careers')}
                  className="mt-4 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Careers
                </button>
              </div>
            )}

            {activeTab === 'admissions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Admission Process Steps ({admissions.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit content directly or click the clear icon to wipe a slot’s text.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAdmissions(DEFAULT_ADMISSIONS);
                      flashSaved('Default admission steps restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>
                {renderSectionHeaderEditor('admissions')}
                <div className="p-4 bg-surface-tint border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Left Panel Subtitle
                    </label>
                    <input
                      type="text"
                      value={sectionMeta.admissionsSubtitle || ''}
                      onChange={(e) =>
                        setSectionMeta((prev) => ({ ...prev, admissionsSubtitle: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs text-slate-700"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Form Heading
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.admissionsFormTitle || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, admissionsFormTitle: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Submit Button Label
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.admissionsFormBtn || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, admissionsFormBtn: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Form Disclaimer
                    </label>
                    <input
                      type="text"
                      value={sectionMeta.admissionsDisclaimer || ''}
                      onChange={(e) =>
                        setSectionMeta((prev) => ({ ...prev, admissionsDisclaimer: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs text-slate-700"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-200">
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Phone Prefix
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.admissionsPhoneCode ?? 'IN +91'}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, admissionsPhoneCode: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-mono"
                      />
                    </div>
                    <div className="sm:col-span-9">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Current Status Dropdown Options (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={
                          sectionMeta.admissionsRoles ??
                          'College Student, Recent Graduate, Working Professional, Career Switcher'
                        }
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, admissionsRoles: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-12">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Orbital Ring Node Tooltips (8 labels, comma-separated)
                      </label>
                      <input
                        type="text"
                        value={
                          sectionMeta.admissionsOrbitalLabels ??
                          'Growth, Code, Mentorship, Launch, Quality, Systems, Data, Cloud'
                        }
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, admissionsOrbitalLabels: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-12">
                      <p className="text-[11px] text-slate-500">
                        Course dropdown syncs live from the{' '}
                        <button
                          type="button"
                          onClick={() => setActiveTab('courses')}
                          className="font-semibold text-brand hover:underline cursor-pointer"
                        >
                          Courses
                        </button>{' '}
                        tab ({courses.length} live programs).
                      </p>
                    </div>
                  </div>
                </div>
                {admissions.map((step, idx) => (
                  <div key={step.num} className="p-4 border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-brand">{step.num}</span>
                      <div className="flex items-center gap-1">
                        {(clearedItems[`admissions-${idx}`] || !step.title.trim()) && (
                          <button
                            type="button"
                            onClick={() => undoSlot('admissions', idx, setAdmissions, DEFAULT_ADMISSIONS, 'Admission step')}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 hover:border-slate-400 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Undo</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            clearSlot('admissions', idx, step, setAdmissions, { title: '', description: '' }, 'Admission step')
                          }
                          title="Clear content"
                          aria-label={`Clear content for step ${step.num}`}
                          className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="text"
                      placeholder="Step title"
                      value={step.title}
                      onChange={(e) =>
                        setAdmissions((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, title: e.target.value } : s))
                        )
                      }
                      className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                    />
                    <input
                      type="text"
                      placeholder="Step description"
                      value={step.description}
                      onChange={(e) =>
                        setAdmissions((prev) =>
                          prev.map((s, i) => (i === idx ? { ...s, description: e.target.value } : s))
                        )
                      }
                      className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => flashSaved('Admissions')}
                  className="px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Admissions
                </button>
              </div>
            )}

            {activeTab === 'faq' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      FAQ ({faqs.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit content directly or click the clear icon to wipe a question’s text.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFaqs(DEFAULT_FAQS);
                      flashSaved('Default FAQs restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>
                {renderSectionHeaderEditor('faq')}
                <div className="mt-3 p-4 bg-surface-tint border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Expand Button Label
                    </label>
                    <input
                      type="text"
                      value={sectionMeta.faqExpandLabel ?? 'Expand all'}
                      onChange={(e) =>
                        setSectionMeta((prev) => ({ ...prev, faqExpandLabel: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Collapse Button Label
                    </label>
                    <input
                      type="text"
                      value={sectionMeta.faqCollapseLabel ?? 'Collapse all'}
                      onChange={(e) =>
                        setSectionMeta((prev) => ({ ...prev, faqCollapseLabel: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                    />
                  </div>
                </div>
                <div className="mt-3 p-4 bg-surface-tint border border-slate-200 space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-brand font-semibold">
                    Bottom Callback Banner
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Banner Title
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.faqCtaTitle || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, faqCtaTitle: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Banner Subtitle
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.faqCtaSubtitle || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, faqCtaSubtitle: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs text-slate-700"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Button Label
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.faqCtaBtn || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, faqCtaBtn: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-[#111111]"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {faqs.map((item, idx) => (
                    <div key={`${item.category}-${idx}`} className="p-4 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-brand font-semibold">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-1">
                          {(clearedItems[`faqs-${idx}`] || !item.q.trim()) && (
                            <button
                              type="button"
                              onClick={() => undoSlot('faqs', idx, setFaqs, DEFAULT_FAQS, 'FAQ')}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 hover:border-slate-400 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Undo</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              clearSlot('faqs', idx, item, setFaqs, { q: '', a: '' }, 'FAQ')
                            }
                            title="Clear content"
                            aria-label={`Clear FAQ ${idx + 1}`}
                            className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        placeholder="Question"
                        value={item.q}
                        onChange={(e) =>
                          setFaqs((prev) =>
                            prev.map((f, i) => (i === idx ? { ...f, q: e.target.value } : f))
                          )
                        }
                        className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                      />
                      <input
                        type="text"
                        placeholder="Answer"
                        value={item.a}
                        onChange={(e) =>
                          setFaqs((prev) =>
                            prev.map((f, i) => (i === idx ? { ...f, a: e.target.value } : f))
                          )
                        }
                        className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => flashSaved('FAQ')}
                  className="mt-4 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save FAQ
                </button>
              </div>
            )}

            {activeTab === 'key-features' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Key Features ({keyFeatures.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit the 6 training feature pillars and the floating CTA card shown below Courses.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setKeyFeatures(DEFAULT_KEY_FEATURES);
                      setKeyFeaturesHeader(DEFAULT_KEY_FEATURES_HEADER);
                      flashSaved('Default key features restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>

                <div className="mt-4 p-4 bg-surface-tint border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Eyebrow (Caps)
                    </label>
                    <input
                      type="text"
                      value={keyFeaturesHeader.eyebrow || ''}
                      onChange={(e) =>
                        setKeyFeaturesHeader((prev) => ({ ...prev, eyebrow: e.target.value.toUpperCase() }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold uppercase"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Section Heading
                    </label>
                    <input
                      type="text"
                      value={keyFeaturesHeader.title || ''}
                      onChange={(e) =>
                        setKeyFeaturesHeader((prev) => ({ ...prev, title: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-sm font-semibold"
                    />
                  </div>
                  <div className="sm:col-span-12">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={keyFeaturesHeader.subtitle || ''}
                      onChange={(e) =>
                        setKeyFeaturesHeader((prev) => ({ ...prev, subtitle: e.target.value }))
                      }
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {keyFeatures.map((item, idx) => (
                    <div key={`kf-${idx}`} className="p-4 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-bold text-brand">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-1">
                          {(clearedItems[`kf-${idx}`] || !item.title.trim()) && (
                            <button
                              type="button"
                              onClick={() => undoSlot('kf', idx, setKeyFeatures, DEFAULT_KEY_FEATURES, 'Key feature')}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Undo</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => clearSlot('kf', idx, item, setKeyFeatures, { title: '', description: '' }, 'Key feature')}
                            className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                            aria-label={`Clear feature ${idx + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        placeholder="Feature title"
                        value={item.title || ''}
                        onChange={(e) =>
                          setKeyFeatures((prev) => prev.map((f, i) => (i === idx ? { ...f, title: e.target.value } : f)))
                        }
                        className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                      />
                      <input
                        type="text"
                        placeholder="Feature description"
                        value={item.description || ''}
                        onChange={(e) =>
                          setKeyFeatures((prev) => prev.map((f, i) => (i === idx ? { ...f, description: e.target.value } : f)))
                        }
                        className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                      />
                    </div>
                  ))}
                </div>

                {/* Standalone Bottom CTA Card Editor (matches live site order) */}
                <div className="mt-6 p-5 bg-surface-tint border border-slate-200 rounded-xl space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-slate-200">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                        Bottom Callout Card
                      </p>
                      <h3 className="text-sm font-bold text-[#111111]">
                        Upskill CTA Banner (below the 6 features)
                      </h3>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      Phone: <strong>{contact.phone}</strong> (from{' '}
                      <button
                        type="button"
                        onClick={() => setActiveTab('contact')}
                        className="font-semibold text-brand hover:underline cursor-pointer"
                      >
                        Footer &amp; Contact
                      </button>
                      )
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Headline Prefix
                      </label>
                      <input
                        type="text"
                        value={keyFeaturesHeader.ctaTitlePrefix ?? ''}
                        onChange={(e) =>
                          setKeyFeaturesHeader((prev) => ({ ...prev, ctaTitlePrefix: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Highlight (Red)
                      </label>
                      <input
                        type="text"
                        value={keyFeaturesHeader.ctaHighlight ?? ''}
                        onChange={(e) =>
                          setKeyFeaturesHeader((prev) => ({ ...prev, ctaHighlight: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold text-brand"
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Headline Suffix
                      </label>
                      <input
                        type="text"
                        value={keyFeaturesHeader.ctaTitleSuffix ?? ''}
                        onChange={(e) =>
                          setKeyFeaturesHeader((prev) => ({ ...prev, ctaTitleSuffix: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Subtitle
                      </label>
                      <input
                        type="text"
                        value={keyFeaturesHeader.ctaSubtitle || ''}
                        onChange={(e) =>
                          setKeyFeaturesHeader((prev) => ({ ...prev, ctaSubtitle: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Button Label
                      </label>
                      <input
                        type="text"
                        value={keyFeaturesHeader.ctaBtn || ''}
                        onChange={(e) =>
                          setKeyFeaturesHeader((prev) => ({ ...prev, ctaBtn: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => flashSaved('Key Features')}
                  className="mt-4 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Key Features
                </button>
              </div>
            )}

            {activeTab === 'ai-edge' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      AI Edge &amp; Tools ({aiEdge.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit the crimson Modern Engineering Edge section, 4 white cards, and scrolling tools marquee.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAiEdge(DEFAULT_AI_EDGE);
                      setAiEdgeHeader(DEFAULT_AI_EDGE_HEADER);
                      flashSaved('Default AI Edge restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>

                <div className="mt-4 p-4 bg-surface-tint border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-4">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Eyebrow (Caps)</label>
                    <input
                      type="text"
                      value={aiEdgeHeader.eyebrow || ''}
                      onChange={(e) => setAiEdgeHeader((prev) => ({ ...prev, eyebrow: e.target.value.toUpperCase() }))}
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold uppercase"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Heading</label>
                    <input
                      type="text"
                      value={aiEdgeHeader.title || ''}
                      onChange={(e) => setAiEdgeHeader((prev) => ({ ...prev, title: e.target.value }))}
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-sm font-semibold"
                    />
                  </div>
                  <div className="sm:col-span-12">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={aiEdgeHeader.subtitle || ''}
                      onChange={(e) => setAiEdgeHeader((prev) => ({ ...prev, subtitle: e.target.value }))}
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {aiEdge.map((item, idx) => (
                    <div key={`ai-${idx}`} className="p-4 border border-slate-200 space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-bold text-brand">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-1">
                          {(clearedItems[`ai-${idx}`] || !item.title.trim()) && (
                            <button
                              type="button"
                              onClick={() => undoSlot('ai', idx, setAiEdge, DEFAULT_AI_EDGE, 'AI Edge card')}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Undo</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => clearSlot('ai', idx, item, setAiEdge, { title: '', description: '' }, 'AI Edge card')}
                            className="p-1.5 text-slate-400 hover:text-brand cursor-pointer"
                            aria-label={`Clear AI Edge card ${idx + 1}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-8">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Card Title
                          </label>
                          <input
                            type="text"
                            placeholder="Card title"
                            value={item.title || ''}
                            onChange={(e) =>
                              setAiEdge((prev) => prev.map((a, i) => (i === idx ? { ...a, title: e.target.value } : a)))
                            }
                            className="w-full h-9 px-3 border border-slate-300 text-sm font-semibold"
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Card Icon
                          </label>
                          <select
                            value={item.icon || ['sparkles', 'review', 'rocket', 'git'][idx % 4]}
                            onChange={(e) =>
                              setAiEdge((prev) => prev.map((a, i) => (i === idx ? { ...a, icon: e.target.value } : a)))
                            }
                            className="w-full h-9 px-2.5 bg-white border border-slate-300 text-xs font-medium text-slate-700"
                          >
                            <option value="sparkles">Sparkles (AI)</option>
                            <option value="review">Code Review</option>
                            <option value="rocket">Rocket (Deploy)</option>
                            <option value="git">Git Branch</option>
                            <option value="bot">Bot</option>
                            <option value="cpu">CPU / System</option>
                            <option value="terminal">Terminal</option>
                            <option value="code">Code</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Card Description
                        </label>
                        <input
                          type="text"
                          placeholder="Card description"
                          value={item.description || ''}
                          onChange={(e) =>
                            setAiEdge((prev) => prev.map((a, i) => (i === idx ? { ...a, description: e.target.value } : a)))
                          }
                          className="w-full h-9 px-3 border border-slate-300 text-xs text-slate-700"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Standalone Bottom Tools Marquee Editor (matches live site order) */}
                <div className="mt-6 p-5 bg-surface-tint border border-slate-200 rounded-xl space-y-3">
                  <div className="pb-2 border-b border-slate-200">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                      Bottom Scrolling Strip
                    </p>
                    <h3 className="text-sm font-bold text-[#111111]">
                      Tools You’ll Learn With Us Marquee
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Strip Label
                      </label>
                      <input
                        type="text"
                        value={aiEdgeHeader.toolsLabel || ''}
                        onChange={(e) => setAiEdgeHeader((prev) => ({ ...prev, toolsLabel: e.target.value }))}
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Scrolling Tools (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={aiEdgeHeader.tools || ''}
                        onChange={(e) => setAiEdgeHeader((prev) => ({ ...prev, tools: e.target.value }))}
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => flashSaved('AI Edge section')}
                  className="mt-4 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save AI Edge
                </button>
              </div>
            )}

            {activeTab === 'partners' && (
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#111111]">
                      Patrons &amp; Partners ({partners.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Edit the heading and organisation names displayed in the 7×3 IST Patrons grid.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPartners(DEFAULT_PARTNERS);
                      setPartnersHeader(DEFAULT_PARTNERS_HEADER);
                      flashSaved('Default partners restored');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:border-[#111111] text-[11px] font-semibold text-slate-700 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                </div>

                <div className="mt-4 p-4 bg-surface-tint border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Eyebrow (Caps)</label>
                    <input
                      type="text"
                      value={partnersHeader.eyebrow || ''}
                      onChange={(e) => setPartnersHeader((prev) => ({ ...prev, eyebrow: e.target.value.toUpperCase() }))}
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold uppercase"
                    />
                  </div>
                  <div className="sm:col-span-6">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Section Heading</label>
                    <input
                      type="text"
                      value={partnersHeader.title || ''}
                      onChange={(e) => setPartnersHeader((prev) => ({ ...prev, title: e.target.value }))}
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-sm font-semibold"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Count Label (Caps)</label>
                    <input
                      type="text"
                      value={partnersHeader.countLabel ?? 'ORGANISATIONS'}
                      onChange={(e) => setPartnersHeader((prev) => ({ ...prev, countLabel: e.target.value.toUpperCase() }))}
                      className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold uppercase"
                    />
                  </div>
                </div>

                {/* Add Extra Partner Form */}
                <form
                  onSubmit={addPartner}
                  className="mt-4 p-4 bg-white border border-dashed border-slate-300 rounded-xl flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  {newPartner.image ? (
                    <img
                      src={newPartner.image}
                      alt="New partner preview"
                      className="w-11 h-11 object-contain bg-slate-50 border border-slate-200 rounded p-1 shrink-0"
                    />
                  ) : (
                    <span className="w-11 h-11 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0">
                      <Upload className="w-4 h-4" aria-hidden="true" />
                    </span>
                  )}
                  <input
                    type="text"
                    placeholder="New organisation name"
                    value={newPartner.name}
                    onChange={(e) => setNewPartner((prev) => ({ ...prev, name: e.target.value }))}
                    className="flex-1 h-9 px-3 border border-slate-300 text-xs font-medium focus:outline-none focus:border-[#111111]"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 h-9 px-3 border border-slate-300 hover:border-brand text-xs font-semibold text-slate-700 hover:text-brand cursor-pointer shrink-0 transition-colors">
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{newPartner.image ? 'Change WebP' : 'Upload WebP'}</span>
                    <input
                      type="file"
                      accept="image/webp,.webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        e.target.value = '';
                        readPartnerWebp(file, (dataUrl) => {
                          setNewPartner((prev) => ({ ...prev, image: dataUrl }));
                          flashSaved('WebP logo ready');
                        });
                      }}
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 h-9 px-4 bg-[#111111] hover:bg-brand text-white text-xs font-bold uppercase tracking-wider cursor-pointer shrink-0 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add Partner</span>
                  </button>
                </form>
                <p className="mt-1.5 text-[11px] text-slate-400">
                  Accepted format: <strong>WebP (.webp)</strong> only · max 1 MB · transparent or white background recommended for crisp quality.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {partners.map((partner, idx) => (
                    <div key={partner.id} className="p-3 border border-slate-200 space-y-2.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={partner.image}
                          alt={partner.name}
                          className="w-12 h-12 object-contain bg-white border border-slate-100 rounded p-1 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold text-brand">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="flex items-center gap-1">
                              {(clearedItems[`partners-${idx}`] || !partner.name.trim()) && (
                                <button
                                  type="button"
                                  onClick={() => undoSlot('partners', idx, setPartners, DEFAULT_PARTNERS, 'Partner')}
                                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 hover:text-[#111111] border border-slate-200 cursor-pointer"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  <span>Undo</span>
                                </button>
                              )}
                              {idx >= DEFAULT_PARTNERS.length ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPartners((prev) => prev.filter((_, i) => i !== idx));
                                    flashSaved('Partner removed');
                                  }}
                                  title="Remove partner"
                                  aria-label={`Remove partner ${partner.name}`}
                                  className="p-1 text-slate-400 hover:text-brand cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    clearSlot('partners', idx, partner, setPartners, { name: '' }, 'Partner')
                                  }
                                  title="Clear name"
                                  aria-label={`Clear partner ${idx + 1}`}
                                  className="p-1 text-slate-400 hover:text-brand cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                          <input
                            type="text"
                            placeholder="Organisation name"
                            value={partner.name || ''}
                            onChange={(e) =>
                              setPartners((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, name: e.target.value } : p))
                              )
                            }
                            className="w-full h-8 px-2 mt-1 border border-slate-300 text-xs font-medium"
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-slate-200 hover:border-brand text-[11px] font-semibold text-slate-600 hover:text-brand cursor-pointer transition-colors">
                          <Upload className="w-3 h-3" />
                          <span>Upload WebP</span>
                          <input
                            type="file"
                            accept="image/webp,.webp"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              readPartnerWebp(file, (dataUrl) => {
                                setPartners((prev) =>
                                  prev.map((p, i) => (i === idx ? { ...p, image: dataUrl } : p))
                                );
                                flashSaved(`${partner.name || 'Partner'} WebP logo`);
                              });
                            }}
                          />
                        </label>
                        <span className="font-mono text-[10px] text-slate-400">
                          WebP · max 1 MB
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => flashSaved('Partners')}
                  className="mt-4 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Partners
                </button>
              </div>
            )}

            {activeTab === 'buttons' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-[#111111]">
                    Website Buttons &amp; Links
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Manage every main call-to-action button across the homepage from one central place.
                  </p>
                </div>

                {/* Hero Buttons */}
                <div className="p-4 sm:p-5 bg-surface-tint border border-slate-200 rounded-xl space-y-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                    01 · Hero Section Buttons
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Primary Button Label
                      </label>
                      <input
                        type="text"
                        value={hero.primaryBtn}
                        onChange={(e) => setHero((prev) => ({ ...prev, primaryBtn: e.target.value }))}
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Primary Button Link
                      </label>
                      <input
                        type="text"
                        value={hero.primaryBtnLink}
                        onChange={(e) => setHero((prev) => ({ ...prev, primaryBtnLink: e.target.value }))}
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Secondary Button Label
                      </label>
                      <input
                        type="text"
                        value={hero.secondaryBtn}
                        onChange={(e) => setHero((prev) => ({ ...prev, secondaryBtn: e.target.value }))}
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Secondary Button Link
                      </label>
                      <input
                        type="text"
                        value={hero.secondaryBtnLink}
                        onChange={(e) => setHero((prev) => ({ ...prev, secondaryBtnLink: e.target.value }))}
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Section CTA Buttons */}
                <div className="p-4 sm:p-5 bg-surface-tint border border-slate-200 rounded-xl space-y-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                    02 · Section Call-to-Action Buttons
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Projects Header Button
                      </label>
                      <input
                        type="text"
                        value={projectsHeader.ctaBtn ?? 'Talk to our team'}
                        onChange={(e) =>
                          setProjectsHeader((prev) => ({ ...prev, ctaBtn: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Key Features CTA Button
                      </label>
                      <input
                        type="text"
                        value={keyFeaturesHeader.ctaBtn || ''}
                        onChange={(e) =>
                          setKeyFeaturesHeader((prev) => ({ ...prev, ctaBtn: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Careers CTA Button
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.careersCta || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, careersCta: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Admissions Form Submit Button
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.admissionsFormBtn || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, admissionsFormBtn: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        FAQ Callback Banner Button
                      </label>
                      <input
                        type="text"
                        value={sectionMeta.faqCtaBtn || ''}
                        onChange={(e) =>
                          setSectionMeta((prev) => ({ ...prev, faqCtaBtn: e.target.value }))
                        }
                        className="w-full h-9 px-3 bg-white border border-slate-300 text-xs font-semibold"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Phone CTA Sync Note */}
                <div className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-600">
                  <span>
                    Call buttons across the site (<strong>{contact.phone}</strong>) sync live from{' '}
                    <strong>Footer &amp; Contact</strong>.
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveTab('contact')}
                    className="font-semibold text-brand hover:underline cursor-pointer shrink-0 self-start sm:self-auto"
                  >
                    Edit Phone &amp; Socials →
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => flashSaved('Website buttons')}
                  className="px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Buttons
                </button>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-[#111111]">Footer &amp; Contact Details</h2>

                <div className="space-y-3 pt-2 border-t border-slate-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
                    Campus &amp; Contact
                  </p>
                  {[
                    { key: 'company', label: 'Company Name' },
                    { key: 'addressLine1', label: 'Address Line 1' },
                    { key: 'addressLine2', label: 'Address Line 2' },
                    { key: 'phone', label: 'Phone / WhatsApp' },
                    { key: 'email', label: 'Contact Email' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={contact[field.key] || ''}
                        onChange={(e) => setContact((prev) => ({ ...prev, [field.key]: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
                    Social Links
                  </p>
                  {[
                    { key: 'linkedin', label: 'LinkedIn URL' },
                    { key: 'youtube', label: 'YouTube URL' },
                    { key: 'instagram', label: 'Instagram URL' },
                    { key: 'whatsapp', label: 'WhatsApp URL' },
                    { key: 'website', label: 'Website URL' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={contact[field.key] || ''}
                        onChange={(e) => setContact((prev) => ({ ...prev, [field.key]: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm font-mono focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
                    Footer Column Headings &amp; Controls
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Column 1 Heading
                      </label>
                      <input
                        type="text"
                        value={contact.colCourses ?? 'Explore Courses'}
                        onChange={(e) => setContact((prev) => ({ ...prev, colCourses: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Column 2 Heading
                      </label>
                      <input
                        type="text"
                        value={contact.colResources ?? 'Resources'}
                        onChange={(e) => setContact((prev) => ({ ...prev, colResources: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Column 3 Heading
                      </label>
                      <input
                        type="text"
                        value={contact.colInstitute ?? 'Institute'}
                        onChange={(e) => setContact((prev) => ({ ...prev, colInstitute: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Column 4 Heading
                      </label>
                      <input
                        type="text"
                        value={contact.colSocials ?? 'Socials'}
                        onChange={(e) => setContact((prev) => ({ ...prev, colSocials: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Back to Top Label
                      </label>
                      <input
                        type="text"
                        value={contact.backToTopLabel ?? 'Back to top'}
                        onChange={(e) => setContact((prev) => ({ ...prev, backToTopLabel: e.target.value }))}
                        className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div className="flex items-end pb-2">
                      <p className="text-[11px] text-slate-500">
                        Course links list syncs live from the{' '}
                        <button
                          type="button"
                          onClick={() => setActiveTab('courses')}
                          className="font-semibold text-brand hover:underline cursor-pointer"
                        >
                          Courses
                        </button>{' '}
                        tab (first 8 programs shown).
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
                    Copyright Line
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Copyright Text
                    </label>
                    <input
                      type="text"
                      value={contact.copyright || ''}
                      onChange={(e) => setContact((prev) => ({ ...prev, copyright: e.target.value }))}
                      className="w-full h-10 px-3 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => flashSaved('Contact details')}
                  className="px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Save Contact Info
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
