import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

// Single config variable — update here whenever the WhatsApp number changes
const WHATSAPP_NUMBER = '917708697677';

const NEED_OPTIONS = [
  'Admissions',
  'Book Free Demo',
  'Fees & Syllabus',
  'LMS Info',
  'Custom Query',
];

function WhatsAppIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.58 0 11.93-5.36 11.93-11.94 0-3.19-1.24-6.18-3.48-8.42zM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.86-9.91 9.86zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

export default function AskIITWidget() {
  const { courses } = useCurriculum();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [need, setNeed] = useState(NEED_OPTIONS[0]);
  const [customNote, setCustomNote] = useState('');
  const [errors, setErrors] = useState({});
  const widgetRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (e) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const clearError = (key) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleStartChat = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedNote = customNote.trim();

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!course) {
      nextErrors.course = 'Please select a course.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const notePart = trimmedNote ? ` ${trimmedNote}` : '';
    const message = `Hi IIT Academy, my name is ${trimmedName}. I am interested in the ${course} program and would like details about ${need}.${notePart}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) win.opener = null;
    setOpen(false);
  };

  return (
    <div
      ref={widgetRef}
      className="fixed bottom-16 right-5 z-30 flex flex-col items-end gap-2.5"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Chat on WhatsApp"
          className="w-[calc(100vw-2.5rem)] max-w-sm max-h-[75vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
        >
          {/* Compact Red + Warm Gold Header */}
          <div className="sticky top-0 z-10 bg-brand text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-accent text-[#111111] flex items-center justify-center shrink-0">
                <WhatsAppIcon className="w-4 h-4" />
              </span>
              <div className="leading-tight min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                  Quick Connect
                </p>
                <p className="text-sm font-bold text-white truncate">
                  Chat on WhatsApp
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp widget"
              className="w-7 h-7 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleStartChat} noValidate className="p-4 space-y-3.5 bg-white">
            {/* Name */}
            <div>
              <label htmlFor="wa-name" className="block text-[11px] font-semibold text-[#111111] mb-1">
                Name
              </label>
              <input
                id="wa-name"
                type="text"
                maxLength={80}
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearError('name');
                }}
                className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-xs text-[#111111] placeholder:text-slate-400 focus:outline-none focus:bg-white transition-colors ${
                  errors.name ? 'border-brand' : 'border-slate-200 focus:border-brand'
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-[11px] font-medium text-brand">{errors.name}</p>
              )}
            </div>

            {/* Course Dropdown */}
            <div>
              <label htmlFor="wa-course" className="block text-[11px] font-semibold text-[#111111] mb-1">
                Course / Program
              </label>
              <select
                id="wa-course"
                value={course}
                onChange={(e) => {
                  setCourse(e.target.value);
                  clearError('course');
                }}
                className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-xs focus:outline-none focus:bg-white transition-colors ${
                  course ? 'text-[#111111]' : 'text-slate-400'
                } ${errors.course ? 'border-brand' : 'border-slate-200 focus:border-brand'}`}
              >
                <option value="">Choose a program</option>
                {courses.map((item) => (
                  <option key={item.id} value={item.title} className="text-[#111111]">
                    {item.title}
                  </option>
                ))}
                <option value="Other" className="text-[#111111]">
                  Other
                </option>
              </select>
              {errors.course && (
                <p className="mt-1 text-[11px] font-medium text-brand">{errors.course}</p>
              )}
            </div>

            {/* Selectable Need Pills */}
            <div>
              <p className="text-[11px] font-semibold text-[#111111] mb-1.5">
                What do you need?
              </p>
              <div className="flex flex-wrap gap-1.5">
                {NEED_OPTIONS.map((option) => {
                  const isActive = need === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setNeed(option)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-accent border-accent text-[#111111]'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-brand hover:text-brand'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Note */}
            <div>
              <label htmlFor="wa-note" className="block text-[11px] font-semibold text-[#111111] mb-1">
                Message / Note <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="wa-note"
                rows={2}
                maxLength={300}
                placeholder="Share your question or preferred batch timing"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-[#111111] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-brand resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Start WhatsApp Chat</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="WhatsApp Us"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-dark border border-accent/70 hover:border-accent text-white text-xs font-semibold shadow-md hover:shadow-[0_6px_20px_rgba(245,180,0,0.45)] transition-all duration-200 cursor-pointer"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0 text-accent" />
        <span>WhatsApp Us</span>
      </button>
    </div>
  );
}
