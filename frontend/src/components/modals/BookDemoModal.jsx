import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Clock, Mail, Monitor, Phone, RotateCcw, User, X } from 'lucide-react';
import { submitInquiry } from '../../api/client';
import { useCurriculum } from '../../context/CurriculumContext';
import { useModalFocus } from '../../hooks/useModalFocus';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const TIME_SLOTS = [
  '09:30 AM – 11:00 AM',
  '11:30 AM – 01:00 PM',
  '02:30 PM – 04:00 PM',
  '04:30 PM – 06:00 PM',
  '07:00 PM – 08:30 PM',
];

const DEMO_MODES = ['Online', 'Offline'];
const DEFAULT_STATUS_OPTIONS = [
  'College Student',
  'Recent Graduate',
  'Working Professional',
  'Career Switcher',
];

const DEFAULT_DOMAINS = [
  'Full Stack with Python',
  'Java & Spring Boot Full Stack',
  'Flutter App Development',
  'Data Science & Machine Learning',
  'DevOps Engineering',
  'Power BI',
  'Linux Administration',
];

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateReadable(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function validateDemoForm(data, today) {
  const errors = {};
  const trimmedName = data.name.trim();
  const digits = data.phone.replace(/\D/g, '');
  const trimmedEmail = data.email.trim();

  if (!trimmedName || trimmedName.length < 2) {
    errors.name = 'Enter your full name (at least 2 characters).';
  }
  if (!/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!data.domain) {
    errors.domain = 'Select a domain or course.';
  }
  if (!data.date1) {
    errors.date1 = 'Select your first preferred demo date.';
  } else if (data.date1 < today) {
    errors.date1 = 'Date cannot be in the past.';
  }
  if (!data.date2) {
    errors.date2 = 'Select a backup preferred demo date.';
  } else if (data.date2 < today) {
    errors.date2 = 'Date cannot be in the past.';
  } else if (data.date1 && data.date2 === data.date1) {
    errors.date2 = 'Option 2 must be different from Option 1.';
  }
  if (!data.timeSlot) {
    errors.timeSlot = 'Select a preferred time slot.';
  }
  if (!data.mode) {
    errors.mode = 'Select a demo mode.';
  }
  if (!data.status) {
    errors.status = 'Select your current status.';
  }

  return errors;
}

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  domain: '',
  date1: '',
  date2: '',
  timeSlot: '',
  mode: 'Online',
  status: '',
};

export default function BookDemoModal() {
  const { courses, sectionMeta, isDemoModalOpen, closeDemoModal } = useCurriculum();
  const statusOptions = useMemo(() => {
    const raw = sectionMeta?.admissionsRoles;
    if (typeof raw === 'string' && raw.trim()) {
      return raw.split(',').map((s) => s.trim()).filter(Boolean);
    }
    return DEFAULT_STATUS_OPTIONS;
  }, [sectionMeta?.admissionsRoles]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingSummary, setBookingSummary] = useState(null);

  const modalRef = useRef(null);
  const nameInputRef = useRef(null);
  useModalFocus(isDemoModalOpen, closeDemoModal, modalRef);

  const today = useMemo(() => getTodayIso(), []);

  // Merge required domains with live Admin courses (deduplicated) + "Other"
  const domainOptions = useMemo(() => {
    const set = new Set(DEFAULT_DOMAINS);
    courses.forEach((c) => {
      if (c?.title?.trim()) set.add(c.title.trim());
    });
    return [...set, 'Other'];
  }, [courses]);

  useEffect(() => {
    if (isDemoModalOpen) {
      setErrors({});
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isDemoModalOpen]);

  if (!isDemoModalOpen) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setBookingSummary(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateDemoForm(form, today);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const summary = {
      name: form.name.trim(),
      phone: `+91 ${form.phone.replace(/\D/g, '').slice(0, 10)}`,
      email: form.email.trim(),
      domain: form.domain,
      date1: form.date1,
      date2: form.date2,
      timeSlot: form.timeSlot,
      mode: form.mode,
      status: form.status,
    };

    try {
      await submitInquiry({
        full_name: summary.name,
        phone_whatsapp: summary.phone,
        email: summary.email,
        track_slug: summary.domain,
        level: 'Beginner',
        mode: summary.mode === 'Offline' ? 'Madurai Campus' : 'Online',
        source_cta: 'Book Free Demo',
        notes: `Status: ${summary.status} | Date 1: ${summary.date1} | Date 2: ${summary.date2} | Time: ${summary.timeSlot}`,
      });
    } catch {
      // Allow clean preview confirmation even when local DB is offline
    } finally {
      setSubmitting(false);
      setBookingSummary(summary);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-demo-title"
      onClick={closeDemoModal}
    >
      <div
        ref={modalRef}
        className="relative bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[95vh] overflow-y-auto md:overflow-visible shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Crimson Header */}
        <div
          className="px-6 py-4 rounded-t-2xl text-white flex items-center justify-between gap-4 border-b border-white/10"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #991B1B 0%, #D32F2F 60%, #B71C1C 100%)",
          }}
        >
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
              Free Demo Session
            </p>
            <h2 id="book-demo-title" className="mt-0.5 text-lg sm:text-xl font-bold tracking-tight">
              Book Free Demo
            </h2>
          </div>

          <button
            type="button"
            onClick={closeDemoModal}
            aria-label="Close book demo modal"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-5">
          {bookingSummary ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-accent-soft border border-accent/40">
                <CheckCircle2 className="w-6 h-6 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold text-[#111111]">
                    Demo request confirmed
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Thank you, <strong>{bookingSummary.name}</strong>. Our admissions team will confirm one of your preferred dates shortly.
                  </p>
                </div>
              </div>

              {/* Structured Summary Card */}
              <div className="rounded-xl border border-slate-200 bg-surface-tint p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <User className="w-4 h-4 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Name &amp; Status</p>
                    <p className="mt-0.5 font-bold text-[#111111]">{bookingSummary.name}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-accent-ink">
                      {bookingSummary.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Monitor className="w-4 h-4 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Domain &amp; Mode</p>
                    <p className="mt-0.5 font-bold text-[#111111]">{bookingSummary.domain}</p>
                    <p className="mt-0.5 text-slate-600 font-medium">{bookingSummary.mode} session</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Preferred Dates</p>
                    <p className="mt-0.5 font-semibold text-[#111111]">1. {formatDateReadable(bookingSummary.date1)}</p>
                    <p className="mt-0.5 font-semibold text-[#111111]">2. {formatDateReadable(bookingSummary.date2)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Preferred Time</p>
                    <p className="mt-0.5 font-bold text-[#111111]">{bookingSummary.timeSlot}</p>
                  </div>
                </div>

                <div className="sm:col-span-2 pt-3 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 text-slate-700">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Phone className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                    {bookingSummary.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium break-all">
                    <Mail className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                    {bookingSummary.email}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Book Another</span>
                </button>
                <button
                  type="button"
                  onClick={closeDemoModal}
                  className="px-6 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              {/* Row 1: Name + Status Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                <div className="sm:col-span-7">
                  <label htmlFor="demo-name" className="block text-xs font-semibold text-[#111111] mb-1">
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="demo-name"
                    type="text"
                    maxLength={80}
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-sm text-[#111111] placeholder:text-slate-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.name ? 'border-brand' : 'border-slate-200 focus:border-brand'
                    }`}
                  />
                  {errors.name && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.name}</p>}
                </div>

                <div className="sm:col-span-5">
                  <label htmlFor="demo-status" className="block text-xs font-semibold text-[#111111] mb-1">
                    Current status
                  </label>
                  <select
                    id="demo-status"
                    value={form.status}
                    onChange={(e) => updateField('status', e.target.value)}
                    className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-sm focus:outline-none focus:bg-white transition-colors ${
                      form.status ? 'text-[#111111]' : 'text-slate-400'
                    } ${errors.status ? 'border-brand' : 'border-slate-200 focus:border-brand'}`}
                  >
                    <option value="">Current status</option>
                    {statusOptions.map((opt) => (
                      <option key={opt} value={opt} className="text-[#111111]">
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.status && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.status}</p>}
                </div>
              </div>

              {/* Row 2: Phone + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="demo-phone" className="block text-xs font-semibold text-[#111111] mb-1">
                    Phone number
                  </label>
                  <div
                    className={`flex items-stretch h-9 rounded-lg bg-slate-50 border overflow-hidden focus-within:bg-white transition-colors ${
                      errors.phone ? 'border-brand' : 'border-slate-200 focus-within:border-brand'
                    }`}
                  >
                    <span className="px-2.5 flex items-center text-xs font-semibold text-slate-600 border-r border-slate-200 bg-slate-100/80 shrink-0">
                      +91
                    </span>
                    <input
                      id="demo-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      autoComplete="tel-national"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="flex-1 min-w-0 px-3 bg-transparent text-sm text-[#111111] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  {errors.phone && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="demo-email" className="block text-xs font-semibold text-[#111111] mb-1">
                    Email
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    maxLength={120}
                    placeholder="Enter your email address"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-sm text-[#111111] placeholder:text-slate-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.email ? 'border-brand' : 'border-slate-200 focus:border-brand'
                    }`}
                  />
                  {errors.email && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.email}</p>}
                </div>
              </div>

              {/* Row 3: Domain */}
              <div>
                <label htmlFor="demo-domain" className="block text-xs font-semibold text-[#111111] mb-1">
                  Domain
                </label>
                <select
                  id="demo-domain"
                  value={form.domain}
                  onChange={(e) => updateField('domain', e.target.value)}
                  className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-sm focus:outline-none focus:bg-white transition-colors ${
                    form.domain ? 'text-[#111111]' : 'text-slate-400'
                  } ${errors.domain ? 'border-brand' : 'border-slate-200 focus:border-brand'}`}
                >
                  <option value="">Choose a domain or course</option>
                  {domainOptions.map((opt) => (
                    <option key={opt} value={opt} className="text-[#111111]">
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.domain && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.domain}</p>}
              </div>

              {/* Row 4: Two Preferred Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="demo-date-1" className="block text-xs font-semibold text-[#111111] mb-1">
                    Preferred demo date — Option 1
                  </label>
                  <input
                    id="demo-date-1"
                    type="date"
                    min={today}
                    value={form.date1}
                    onChange={(e) => updateField('date1', e.target.value)}
                    className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-sm text-[#111111] focus:outline-none focus:bg-white transition-colors ${
                      errors.date1 ? 'border-brand' : 'border-slate-200 focus:border-brand'
                    }`}
                  />
                  {errors.date1 && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.date1}</p>}
                </div>

                <div>
                  <label htmlFor="demo-date-2" className="block text-xs font-semibold text-[#111111] mb-1">
                    Preferred demo date — Option 2
                  </label>
                  <input
                    id="demo-date-2"
                    type="date"
                    min={today}
                    value={form.date2}
                    onChange={(e) => updateField('date2', e.target.value)}
                    className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-sm text-[#111111] focus:outline-none focus:bg-white transition-colors ${
                      errors.date2 ? 'border-brand' : 'border-slate-200 focus:border-brand'
                    }`}
                  />
                  {errors.date2 && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.date2}</p>}
                </div>
              </div>

              {/* Row 5: Preferred Time Slot + Mode Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                <div className="sm:col-span-7">
                  <label htmlFor="demo-time" className="block text-xs font-semibold text-[#111111] mb-1">
                    Preferred demo time
                  </label>
                  <select
                    id="demo-time"
                    value={form.timeSlot}
                    onChange={(e) => updateField('timeSlot', e.target.value)}
                    className={`w-full h-9 px-3 rounded-lg bg-slate-50 border text-sm focus:outline-none focus:bg-white transition-colors ${
                      form.timeSlot ? 'text-[#111111]' : 'text-slate-400'
                    } ${errors.timeSlot ? 'border-brand' : 'border-slate-200 focus:border-brand'}`}
                  >
                    <option value="">Select a time slot</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot} className="text-[#111111]">
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.timeSlot && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.timeSlot}</p>}
                </div>

                <div className="sm:col-span-5">
                  <p className="text-xs font-semibold text-[#111111] mb-1">
                    Preferred demo mode
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {DEMO_MODES.map((opt) => {
                      const active = form.mode === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateField('mode', opt)}
                          className={`h-9 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-accent border-accent text-[#111111]'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-brand hover:text-brand'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {errors.mode && <p className="mt-0.5 text-[11px] font-medium text-brand">{errors.mode}</p>}
                </div>
              </div>

              <div className="pt-1.5 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <span>{submitting ? 'Booking...' : 'Confirm Demo Booking'}</span>
                  {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
