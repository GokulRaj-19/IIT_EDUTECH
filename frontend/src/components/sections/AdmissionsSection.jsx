import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  MessageSquare,
  Rocket,
  Settings,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { submitInquiry } from '../../api/client';
import { useCurriculum } from '../../context/CurriculumContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Submit Enquiry',
    description: 'Share your details and preferred course.',
  },
  {
    num: '02',
    title: 'Counsel & Review',
    description: 'Confirm your level and batch schedule with our team.',
  },
  {
    num: '03',
    title: 'Confirm Enrollment',
    description: 'Complete registration and start hands-on training.',
  },
];

const ROLES = [
  'College Student',
  'Recent Graduate',
  'Working Professional',
  'Career Switcher',
];

function validate({ fullName, email, phone, courseTitle, role }) {
  const errors = {};
  const trimmedName = fullName.trim();
  const trimmedEmail = email.trim();
  const digits = phone.replace(/\D/g, '');

  if (trimmedName.length < 2 || !/^[A-Za-z\s.'-]+$/.test(trimmedName)) {
    errors.fullName = 'Enter a valid full name.';
  }
  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }
  if (!courseTitle) {
    errors.courseTitle = 'Select a course of interest.';
  }
  if (!role) {
    errors.role = 'Select your current status.';
  }
  return errors;
}

export default function AdmissionsSection() {
  const { courses, admissionSteps, sectionHeaders, sectionMeta, activeTrackSlug, activeLevel } = useCurriculum();

  const roleOptions = (
    sectionMeta.admissionsRoles ||
    'College Student, Recent Graduate, Working Professional, Career Switcher'
  )
    .split(',')
    .map((r) => r.trim())
    .filter(Boolean);

  const orbitalLabels = (
    sectionMeta.admissionsOrbitalLabels ||
    'Growth, Code, Mentorship, Launch, Quality, Systems, Data, Cloud'
  )
    .split(',')
    .map((l) => l.trim())
    .filter(Boolean);

  const phonePrefix = sectionMeta.admissionsPhoneCode || 'IN +91';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [courseTitle, setCourseTitle] = useState('');
  const [role, setRole] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const clearError = (key) => {
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const errors = validate({ fullName, email, phone, courseTitle, role });
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      await submitInquiry({
        full_name: fullName.trim(),
        email: email.trim(),
        phone_whatsapp: `+91 ${phone.trim()}`,
        track_slug: activeTrackSlug || 'full-stack',
        level: activeLevel || 'Beginner',
        mode: 'Madurai Campus',
        source_cta: 'Advisor Callback',
        notes: `Course: ${courseTitle} | Role: ${role}`,
      });
      setSubmitted(true);
    } catch (err) {
      if (err?.fields && Object.keys(err.fields).length > 0) {
        const next = {};
        if (err.fields.full_name) next.fullName = err.fields.full_name;
        if (err.fields.email) next.email = err.fields.email;
        if (err.fields.phone_whatsapp) next.phone = err.fields.phone_whatsapp;
        if (err.fields.track_slug) next.courseTitle = err.fields.track_slug;
        setFieldErrors(next);
      }
      setErrorMsg(
        err?.message && err.message !== 'Validation failed'
          ? err.message
          : 'Please check the highlighted fields and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setCourseTitle('');
    setRole('');
    setFieldErrors({});
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <section
      id="admissions"
      className="scroll-mt-[68px] bg-surface-tint border-b border-slate-200 min-h-[calc(100vh-116px)] flex flex-col justify-center"
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Clean 2-Column Split Card (Reference Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white overflow-hidden shadow-sm">
          {/* Left Crimson Architectural Glass Panel with Orbital Icon Ring (Reference Layout) */}
          <div
            className="relative overflow-hidden lg:col-span-5 text-white border-b lg:border-b-0 lg:border-r border-slate-200 p-6 sm:p-7 flex flex-col justify-between items-center text-center"
            style={{
              backgroundImage:
                "linear-gradient(160deg, rgba(112, 16, 16, 0.90) 0%, rgba(163, 22, 22, 0.78) 55%, rgba(65, 10, 10, 0.92) 100%), url('/admin-red-bg.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Top Centered Eyebrow + Headline */}
            <div className="relative z-10 max-w-sm">
              <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-widest text-white/85 border border-white/25 bg-white/10 backdrop-blur-sm rounded-full px-3 py-0.5">
                {sectionHeaders.admissions?.eyebrow || 'ADMISSIONS'}
              </span>
              <h2 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight leading-snug text-white">
                {sectionHeaders.admissions?.title || 'Learn Software Where Real Systems Are Built.'}
              </h2>
              <p className="mt-2 text-xs text-white/80 leading-relaxed">
                {sectionMeta.admissionsSubtitle}
              </p>
            </div>

            {/* Orbital Frosted-Glass Skill Icon Ring */}
            <div className="relative z-10 my-4 w-48 h-48 flex items-center justify-center shrink-0">
              {/* Outer Glowing Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-full border border-white/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-9 rounded-full border border-dashed border-white/20"
              />

              {/* Central IIT Academy Hexagon Badge */}
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center">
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
              </div>

              {/* 8 Orbital Frosted Glass Nodes */}
              {[TrendingUp, Code2, MessageSquare, Rocket, ShieldCheck, Settings, Database, Cloud].map(
                (NodeIcon, i) => {
                  const label = orbitalLabels[i] || `Node ${i + 1}`;
                  const angle = (i * 45 - 90) * (Math.PI / 180);
                  const radius = 78;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  return (
                    <span
                      key={`${label}-${i}`}
                      title={label}
                      style={{
                        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
                      }}
                      className="absolute w-9 h-9 rounded-xl bg-white/15 backdrop-blur-md border border-white/30 shadow-md flex items-center justify-center text-white transition-transform duration-300 hover:bg-white hover:text-brand"
                    >
                      <NodeIcon className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                  );
                }
              )}
            </div>

            {/* Compact Live-Synced 3-Step Strip */}
            <div className="relative z-10 w-full pt-3.5 border-t border-white/20 grid grid-cols-3 gap-2 text-center">
              {admissionSteps.map((step) => (
                <div key={step.num} className="px-1">
                  <span className="block font-mono text-[10px] font-bold text-white/75">
                    {step.num}
                  </span>
                  <p className="mt-0.5 text-[11px] font-semibold text-white leading-tight">
                    {step.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right White Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            {submitted ? (
              <div className="py-10 text-center max-w-md mx-auto">
                <CheckCircle2
                  className="w-12 h-12 text-brand mx-auto"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-2xl font-bold text-[#111111]">
                  Request received
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Thank you, <span className="font-semibold text-[#111111]">{fullName}</span>. Our admissions team will reach out shortly about <span className="font-semibold text-[#111111]">{courseTitle}</span>.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 px-5 py-2.5 border border-slate-300 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                  {sectionMeta.admissionsFormTitle}
                </h3>

                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearError('fullName');
                      }}
                      placeholder="Enter your name *"
                      aria-label="Full name"
                      className={`w-full h-10 px-3.5 border text-sm text-[#111111] placeholder:text-slate-400 bg-white focus:outline-none transition-colors ${
                        fieldErrors.fullName
                          ? 'border-brand'
                          : 'border-slate-300 focus:border-[#111111]'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-brand">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError('email');
                      }}
                      placeholder="Enter your email *"
                      aria-label="Email address"
                      className={`w-full h-10 px-3.5 border text-sm text-[#111111] placeholder:text-slate-400 bg-white focus:outline-none transition-colors ${
                        fieldErrors.email
                          ? 'border-brand'
                          : 'border-slate-300 focus:border-[#111111]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-brand">{fieldErrors.email}</p>
                    )}
                  </div>

                  {/* Phone with Country Code Prefix */}
                  <div>
                    <div
                      className={`flex items-stretch h-10 border bg-white transition-colors ${
                        fieldErrors.phone
                          ? 'border-brand'
                          : 'border-slate-300 focus-within:border-[#111111]'
                      }`}
                    >
                      <span className="px-3.5 border-r border-slate-200 flex items-center text-xs font-semibold text-slate-600 bg-surface-tint shrink-0">
                        {phonePrefix}
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          clearError('phone');
                        }}
                        placeholder="Enter your phone number *"
                        aria-label="Phone number"
                        className="flex-1 px-4 text-sm text-[#111111] placeholder:text-slate-400 bg-transparent focus:outline-none"
                      />
                    </div>
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-brand">{fieldErrors.phone}</p>
                    )}
                  </div>

                  {/* Course Selector */}
                  <div>
                    <select
                      value={courseTitle}
                      onChange={(e) => {
                        setCourseTitle(e.target.value);
                        clearError('courseTitle');
                      }}
                      aria-label="Course of interest"
                      className={`w-full h-10 px-3.5 border text-sm bg-white focus:outline-none transition-colors ${
                        courseTitle ? 'text-[#111111]' : 'text-slate-400'
                      } ${
                        fieldErrors.courseTitle
                          ? 'border-brand'
                          : 'border-slate-300 focus:border-[#111111]'
                      }`}
                    >
                      <option value="">Select course of interest *</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.title} className="text-[#111111]">
                          {course.title}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.courseTitle && (
                      <p className="mt-1 text-xs text-brand">{fieldErrors.courseTitle}</p>
                    )}
                  </div>

                  {/* Current Status / Role */}
                  <div>
                    <select
                      value={role}
                      onChange={(e) => {
                        setRole(e.target.value);
                        clearError('role');
                      }}
                      aria-label="Current status"
                      className={`w-full h-10 px-3.5 border text-sm bg-white focus:outline-none transition-colors ${
                        role ? 'text-[#111111]' : 'text-slate-400'
                      } ${
                        fieldErrors.role
                          ? 'border-brand'
                          : 'border-slate-300 focus:border-[#111111]'
                      }`}
                    >
                      <option value="">Current status *</option>
                      {roleOptions.map((item) => (
                        <option key={item} value={item} className="text-[#111111]">
                          {item}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.role && (
                      <p className="mt-1 text-xs text-brand">{fieldErrors.role}</p>
                    )}
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-brand font-medium">{errorMsg}</p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-1 w-full h-11 bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs font-bold uppercase tracking-widest inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{submitting ? 'Submitting...' : sectionMeta.admissionsFormBtn}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="pt-1 text-center text-[11px] text-slate-500 leading-relaxed">
                    {sectionMeta.admissionsDisclaimer}
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
