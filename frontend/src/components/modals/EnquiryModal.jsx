import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { submitInquiry } from '../../api/client';
import { useCurriculum } from '../../context/CurriculumContext';
import { useModalFocus } from '../../hooks/useModalFocus';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_REGEX = /^[+\d\s()-]{7,20}$/;

function validateForm({ fullName, phoneWhatsapp, email, trackSlug, mode }) {
  const errors = {};
  const trimmedName = fullName.trim();
  const trimmedPhone = phoneWhatsapp.trim();
  const trimmedEmail = email.trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.full_name = 'Enter your full name (at least 2 characters).';
  } else if (!/^[A-Za-z\s.'-]+$/.test(trimmedName)) {
    errors.full_name = 'Name should contain letters only.';
  }

  if (!PHONE_CHARS_REGEX.test(trimmedPhone) || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone_whatsapp = 'Enter a valid 10-digit phone or WhatsApp number.';
  }

  if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!trackSlug) {
    errors.track_slug = 'Select a track of interest.';
  }

  if (!mode) {
    errors.mode = 'Select a preferred mode.';
  } else if (mode !== 'Madurai Campus' && mode !== 'Online') {
    errors.mode = 'Select Madurai Campus or Online.';
  }

  return errors;
}

export default function EnquiryModal() {
  const {
    courses,
    activeLevel,
    enquiryModal,
    closeEnquiryModal,
  } = useCurriculum();

  const [fullName, setFullName] = useState('');
  const [phoneWhatsapp, setPhoneWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [trackSlug, setTrackSlug] = useState('');
  const [mode, setMode] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const modalRef = useRef(null);
  useModalFocus(enquiryModal.open, closeEnquiryModal, modalRef);

  useEffect(() => {
    if (enquiryModal.open) {
      setTrackSlug('');
      setMode('');
      setFieldErrors({});
      setErrorMsg('');
      setSuccessMsg('');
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
      phoneWhatsapp,
      email,
      trackSlug,
      mode,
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
      phoneWhatsapp,
      email,
      trackSlug,
      mode,
    });

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await submitInquiry({
        full_name: fullName.trim(),
        phone_whatsapp: phoneWhatsapp.trim(),
        email: email.trim(),
        track_slug: trackSlug,
        level: activeLevel,
        mode,
        source_cta: enquiryModal.sourceCta,
        notes: notes.trim(),
      });
      setSuccessMsg(res.message);
      setFullName('');
      setPhoneWhatsapp('');
      setEmail('');
      setNotes('');
    } catch (err) {
      if (err.fields && Object.keys(err.fields).length > 0) {
        setFieldErrors(err.fields);
      } else {
        setErrorMsg(err.message || 'Unable to submit request.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={closeEnquiryModal}
    >
      <div
        ref={modalRef}
        className="bg-white border border-slate-200 rounded-xl max-w-lg w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold">
              {enquiryModal.sourceCta}
            </span>
            <h2 id="enquiry-modal-title" className="text-base font-bold text-slate-900">
              Connect with IIT Academy Advisors
            </h2>
          </div>
          <button
            type="button"
            onClick={closeEnquiryModal}
            aria-label="Close enquiry modal"
            className="w-8 h-8 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {successMsg ? (
            <div className="p-4 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Request Saved</p>
                <p className="mt-1 text-xs text-emerald-800">{successMsg}</p>
                <button
                  type="button"
                  onClick={closeEnquiryModal}
                  className="mt-3 px-3 py-1.5 rounded bg-emerald-700 text-white text-xs font-medium cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errorMsg && (
                <div role="alert" className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-700">
                  {errorMsg}
                </div>
              )}

              <div>
                <label htmlFor="modal-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  maxLength={80}
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearFieldError('full_name');
                  }}
                  onBlur={() => validateSingleField('full_name')}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(fieldErrors.full_name)}
                  aria-describedby={fieldErrors.full_name ? 'modal-name-error' : undefined}
                  className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${
                    fieldErrors.full_name
                      ? 'border-red-500 focus:border-red-600'
                      : 'border-slate-300 focus:border-brand'
                  }`}
                />
                {fieldErrors.full_name && (
                  <p id="modal-name-error" role="alert" className="mt-1 text-[11px] text-red-600">
                    {fieldErrors.full_name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-medium text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    inputMode="tel"
                    maxLength={15}
                    autoComplete="tel"
                    value={phoneWhatsapp}
                    onChange={(e) => {
                      const sanitized = e.target.value.replace(/[^+\d\s()-]/g, '');
                      setPhoneWhatsapp(sanitized);
                      clearFieldError('phone_whatsapp');
                    }}
                    onBlur={() => validateSingleField('phone_whatsapp')}
                    placeholder="Enter phone number"
                    aria-invalid={Boolean(fieldErrors.phone_whatsapp)}
                    aria-describedby={fieldErrors.phone_whatsapp ? 'modal-phone-error' : undefined}
                    className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${
                      fieldErrors.phone_whatsapp
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-brand'
                    }`}
                  />
                  {fieldErrors.phone_whatsapp && (
                    <p id="modal-phone-error" role="alert" className="mt-1 text-[11px] text-red-600">
                      {fieldErrors.phone_whatsapp}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="modal-email" className="block text-xs font-medium text-slate-700 mb-1">
                    Email (Optional)
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    maxLength={120}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError('email');
                    }}
                    onBlur={() => validateSingleField('email')}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'modal-email-error' : undefined}
                    className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${
                      fieldErrors.email
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-brand'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p id="modal-email-error" role="alert" className="mt-1 text-[11px] text-red-600">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="modal-track" className="block text-xs font-medium text-slate-700 mb-1">
                    Track of Interest *
                  </label>
                  <select
                    id="modal-track"
                    value={trackSlug}
                    onChange={(e) => {
                      setTrackSlug(e.target.value);
                      clearFieldError('track_slug');
                    }}
                    onBlur={() => validateSingleField('track_slug')}
                    aria-invalid={Boolean(fieldErrors.track_slug)}
                    className={`w-full px-3 py-2 rounded-lg border text-sm bg-white focus:outline-none ${
                      trackSlug ? 'text-slate-900' : 'text-slate-400'
                    } ${
                      fieldErrors.track_slug
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-brand'
                    }`}
                  >
                    <option value="">Select track of interest</option>
                    {courses.map((course) => (
                      <option key={course.id} value={course.title} className="text-slate-900">
                        {course.title}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.track_slug && (
                    <p role="alert" className="mt-1 text-[11px] text-red-600">
                      {fieldErrors.track_slug}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-mode" className="block text-xs font-medium text-slate-700 mb-1">
                    Preferred Mode *
                  </label>
                  <select
                    id="modal-mode"
                    value={mode}
                    onChange={(e) => {
                      setMode(e.target.value);
                      clearFieldError('mode');
                    }}
                    onBlur={() => validateSingleField('mode')}
                    aria-invalid={Boolean(fieldErrors.mode)}
                    className={`w-full px-3 py-2 rounded-lg border text-sm bg-white focus:outline-none ${
                      mode ? 'text-slate-900' : 'text-slate-400'
                    } ${
                      fieldErrors.mode
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-slate-300 focus:border-brand'
                    }`}
                  >
                    <option value="">Select preferred mode</option>
                    <option value="Madurai Campus" className="text-slate-900">Madurai Campus</option>
                    <option value="Online" className="text-slate-900">Online</option>
                  </select>
                  {fieldErrors.mode && (
                    <p role="alert" className="mt-1 text-[11px] text-red-600">
                      {fieldErrors.mode}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="modal-notes" className="block text-xs font-medium text-slate-700">
                    Questions / Preferred Visit Time (Optional)
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {notes.length}/500
                  </span>
                </div>
                <textarea
                  id="modal-notes"
                  rows={2}
                  maxLength={500}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any questions or preferred time"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 px-4 rounded-lg bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Send Enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
