import { ArrowUp, Globe, Mail, MessageCircle, Phone } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YouTubeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const SOCIAL_META = [
  { key: 'linkedin', label: 'LinkedIn', icon: LinkedInIcon },
  { key: 'youtube', label: 'YouTube', icon: YouTubeIcon },
  { key: 'instagram', label: 'Instagram', icon: InstagramIcon },
  { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { key: 'website', label: 'Website', icon: Globe },
];

export default function Footer() {
  const { courses, contactInfo, currentUser, navigateTo } = useCurriculum();

  const handleSectionLink = (id) => {
    navigateTo('home', id);
  };

  const portalLabel = currentUser
    ? currentUser.role === 'admin'
      ? 'Dashboard'
      : 'My Portal'
    : 'Sign in';

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* Clean 5-Column Reference Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Address */}
          <div className="lg:col-span-3">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <svg
                width="32"
                height="32"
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
                <div className="text-sm font-extrabold tracking-tight text-[#111111] uppercase">
                  IIT Academy
                </div>
                <div className="font-mono text-[10px] tracking-widest text-brand uppercase">
                  Inovate Solution Tech
                </div>
              </div>
            </button>

            <p className="mt-5 text-xs text-slate-600 leading-relaxed">
              {contactInfo.company}
              <br />
              {contactInfo.addressLine1}
              <br />
              {contactInfo.addressLine2}
            </p>

            <div className="mt-4 space-y-1.5 text-xs text-slate-600">
              <a
                href={`tel:${(contactInfo.phone || '').replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-brand transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>{contactInfo.phone}</span>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 hover:text-brand transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>{contactInfo.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore Courses */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-brand mb-4">
              {contactInfo.colCourses || 'Explore Courses'}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-700">
              {courses.slice(0, 8).map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => handleSectionLink('courses')}
                    className="text-left hover:text-brand transition-colors cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-brand mb-4">
              {contactInfo.colResources || 'Resources'}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-700">
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('courses')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  All Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('projects')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('outcomes')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Outcomes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('workshops')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Masterclass
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('key-features')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Key Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('ai-edge')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  AI Edge
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('faq')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Institute */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-brand mb-4">
              {contactInfo.colInstitute || 'Institute'}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-700">
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('why-iit')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Why IIT
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('careers')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('admissions')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Admissions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('partners')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Partners
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('corporate')}
                  className="hover:text-brand transition-colors cursor-pointer"
                >
                  Corporate
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('admin')}
                  className="font-semibold text-[#111111] hover:text-brand transition-colors cursor-pointer"
                >
                  {portalLabel}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Socials */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-brand mb-4">
              {contactInfo.colSocials || 'Socials'}
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-700">
              {SOCIAL_META.map(({ key, label, icon: Icon }) => {
                const href = contactInfo[key] || '#home';
                return (
                  <li key={label}>
                    {href.startsWith('#') ? (
                      <button
                        type="button"
                        onClick={() => navigateTo('home')}
                        className="inline-flex items-center gap-2.5 hover:text-brand transition-colors cursor-pointer"
                      >
                        <Icon className="w-4 h-4 text-slate-600" aria-hidden="true" />
                        <span>{label}</span>
                      </button>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2.5 hover:text-brand transition-colors"
                      >
                        <Icon className="w-4 h-4 text-slate-600" aria-hidden="true" />
                        <span>{label}</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row (cleared from Ask IIT button) */}
        <div className="mt-10 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 sm:pr-28">
          <span>
            &copy; {new Date().getFullYear()} {contactInfo.copyright || 'IIT Academy · Inovate Solution Technology'}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-semibold text-[#111111] hover:text-brand transition-colors cursor-pointer"
          >
            <span>{contactInfo.backToTopLabel || 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
