import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Phone, X } from 'lucide-react';
import { submitInquiry } from '../../api/client';
import { useCurriculum } from '../../context/CurriculumContext';
import { useModalFocus } from '../../hooks/useModalFocus';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[A-Za-z\s.'-]+$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

function validateForm({ fullName, phoneDigits, email, trackSlug }) {
  const errors = {};
  const trimmedName = fullName.trim();
  const trimmedEmail = email.trim();
  const digits = phoneDigits.replace(/\D/g, '');

  if (!trimmedName) {
    errors.full_name = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.full_name = 'Enter at least 2 characters.';
  } else if (!NAME_REGEX.test(trimmedName)) {
    errors.full_name = 'Use letters and spaces only.';
  }

  if (!digits) {
    errors.phone_whatsapp = 'Mobile number is required.';
  } else if (!INDIAN_MOBILE_REGEX.test(digits)) {
    errors.phone_whatsapp = 'Enter a valid 10-digit mobile number.';
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!trackSlug) {
    errors.track_slug = 'Please select a program of interest.';
  }

  return errors;
}

const HIGHLIGHTS = [
  'Free career counselling',
  'Course fees & batch details',
  'Free demo session',
];

export default function EnquiryModal() {
  const {
    courses,
    contactInfo,
    activePage,
    activeLevel,
    enquiryModal,
    openEnquiryModal,
    closeEnquiryModal,
  } = useCurriculum();

  const [fullName, setFullName] = useState('');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [email, setEmail] = useState('');
  const [trackSlug, setTrackSlug] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const modalRef = useRef(null);
  const nameInputRef = useRef(null);
  const hasAutoOpenedRef = useRef(false);
  useModalFocus(enquiryModal.open, closeEnquiryModal, modalRef);

  const phoneDisplay = contactInfo?.phone || '+91 77086 97677';
  const phoneHref = `tel:${phoneDisplay.replace(/\s+/g, '')}`;

  // Auto-open Admissions & Enquiry popup 3 seconds after opening the homepage
  useEffect(() => {
    if (activePage !== 'home' || hasAutoOpenedRef.current) return;
    const timer = window.setTimeout(() => {
      if (!hasAutoOpenedRef.current) {
        hasAutoOpenedRef.current = true;
        openEnquiryModal('Admissions Open', 'Madurai Campus');
      }
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [activePage, openEnquiryModal]);

  useEffect(() => {
    if (enquiryModal.open) {
      hasAutoOpenedRef.current = true;
      setFieldErrors({});
      setErrorMsg('');
      setSuccessMsg('');
      // Focus the Name input instead of the left-panel phone link
      const focusTimer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(focusTimer);
    }
  }, [enquiryModal.open]);

  if (!enquiryModal.open) return null;

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateSingleField = (field, overrides = {}) => {
    const errors = validateForm({
      fullName,
      phoneDigits,
      email,
      trackSlug,
      ...overrides,
    });
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (errors[field]) {
        next[field] = errors[field];
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const validationErrors = validateForm({
      fullName,
      phoneDigits,
      email,
      trackSlug,
    });

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const cleanDigits = phoneDigits.replace(/\D/g, '');
      const res = await submitInquiry({
        full_name: fullName.trim(),
        phone_whatsapp: `+91 ${cleanDigits}`,
        email: email.trim(),
        track_slug: trackSlug,
        level: activeLevel || 'Beginner',
        mode: enquiryModal.defaultMode || 'Madurai Campus',
        source_cta: enquiryModal.sourceCta || 'Request a Call Back',
        notes: '',
      });
      setSuccessMsg(res.message || 'Thank you! Our admissions team will reach out shortly.');
      setFullName('');
      setPhoneDigits('');
      setEmail('');
      setTrackSlug('');
    } catch (err) {
      if (err?.fields && Object.keys(err.fields).length > 0) {
        setFieldErrors(err.fields);
      } else {
        setErrorMsg(err?.message || 'Unable to submit request. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={closeEnquiryModal}
    >
      <div
        ref={modalRef}
        className="relative bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Deep Crimson & Warm Golden Bokeh Panel */}
        <div
          className="relative md:col-span-5 text-white p-7 sm:p-8 flex flex-col justify-between overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(60, 8, 8, 0.25) 0%, rgba(45, 6, 6, 0.15) 55%, rgba(45, 6, 6, 0.35) 100%), url('/enquiry-modal-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="relative z-10">
            <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent">
              {enquiryModal.sourceCta || 'ADMISSIONS OPEN'}
            </p>

            <h2 className="mt-4 text-2xl sm:text-[28px] font-bold tracking-tight leading-[1.18] text-white">
              Get free career counselling
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-white/80 leading-relaxed">
              Tell us what you want to learn. Our team will reach out and guide you to the right program.
            </p>

            <ul className="mt-6 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/95">
                  <span className="w-5 h-5 rounded-full bg-accent text-[#111111] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={phoneHref}
            className="relative z-10 mt-7 flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
          >
            <span className="w-9 h-9 rounded-lg bg-white/15 text-accent flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span className="block text-[10px] uppercase tracking-wider text-white/70">
                Prefer to talk?
              </span>
              <span className="block mt-0.5 font-mono text-sm font-bold text-white">
                {phoneDisplay}
              </span>
            </div>
          </a>
        </div>

        {/* Right Clean White Form Panel */}
        <div className="relative md:col-span-7 p-7 sm:p-8 flex flex-col justify-center bg-white">
          <button
            type="button"
            onClick={closeEnquiryModal}
            aria-label="Close enquiry modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-brand hover:text-white text-slate-600 flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <X className="w-4 h-4" />
          </button>

          {successMsg ? (
            <div className="py-8 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#111111]">Request received</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
                {successMsg}
              </p>
              <button
                type="button"
                onClick={closeEnquiryModal}
                className="mt-6 px-6 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="pr-8">
                <h3 id="enquiry-modal-title" className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                  Request a call back
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Takes 30 seconds. We never share your details.
                </p>
              </div>

              {errorMsg && (
                <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-brand font-medium">
                  {errorMsg}
                </div>
              )}

              <div>
                <label htmlFor="modal-name" className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Full name
                </label>
                <input
                  ref={nameInputRef}
                  id="modal-name"
                  type="text"
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearFieldError('full_name');
                  }}
                  aria-invalid={Boolean(fieldErrors.full_name)}
                  className={`w-full h-11 px-3.5 rounded-xl bg-slate-50 border text-sm text-[#111111] placeholder:text-slate-400 focus:outline-none focus:bg-white transition-colors ${
                    fieldErrors.full_name
                      ? 'border-brand ring-1 ring-brand/20'
                      : 'border-slate-200 focus:border-brand'
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <div
                    className={`flex items-stretch h-11 rounded-xl bg-slate-50 border overflow-hidden focus-within:bg-white transition-colors ${
                      fieldErrors.phone_whatsapp
                        ? 'border-brand ring-1 ring-brand/20'
                        : 'border-slate-200 focus-within:border-brand'
                    }`}
                  >
                    <span className="px-2.5 flex items-center text-xs font-semibold text-slate-600 border-r border-slate-200 bg-slate-100/80 shrink-0">
                      +91
                    </span>
                    <input
                      id="modal-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      autoComplete="tel-national"
                      placeholder="10-digit mobile number"
                      value={phoneDigits}
                      onChange={(e) => {
                        const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhoneDigits(digitsOnly);
                        clearFieldError('phone_whatsapp');
                      }}
                      aria-invalid={Boolean(fieldErrors.phone_whatsapp)}
                      className="flex-1 min-w-0 px-3 bg-transparent text-sm text-[#111111] placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Email
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    maxLength={120}
                    autoComplete="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError('email');
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`w-full h-11 px-3.5 rounded-xl bg-slate-50 border text-sm text-[#111111] placeholder:text-slate-400 focus:outline-none focus:bg-white transition-colors ${
                      fieldErrors.email
                        ? 'border-brand ring-1 ring-brand/20'
                        : 'border-slate-200 focus:border-brand'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-course" className="block text-xs font-semibold text-[#111111] mb-1.5">
                  Interested in
                </label>
                <select
                  id="modal-course"
                  value={trackSlug}
                  onChange={(e) => {
                    setTrackSlug(e.target.value);
                    clearFieldError('track_slug');
                  }}
                  aria-invalid={Boolean(fieldErrors.track_slug)}
                  className={`w-full h-11 px-3.5 rounded-xl bg-slate-50 border text-sm focus:outline-none focus:bg-white transition-colors ${
                    trackSlug ? 'text-[#111111]' : 'text-slate-400'
                  } ${
                    fieldErrors.track_slug
                      ? 'border-brand ring-1 ring-brand/20'
                      : 'border-slate-200 focus:border-brand'
                  }`}
                >
                  <option value="">Choose a program</option>
                  <option value="General Career Counselling" className="text-[#111111]">
                    Not sure yet — help me choose
                  </option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.title} className="text-[#111111]">
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-12 mt-1 rounded-full bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span>{submitting ? 'Submitting...' : 'Request a call back'}</span>
                {!submitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
