import { useRef } from 'react';
import { Clock, FileCheck2, X } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';
import { useModalFocus } from '../../hooks/useModalFocus';

export default function SyllabusModal() {
  const {
    isSyllabusOpen,
    setIsSyllabusOpen,
    activeTrack,
    activeLevelData,
    openEnquiryModal,
  } = useCurriculum();

  const modalRef = useRef(null);
  useModalFocus(isSyllabusOpen, () => setIsSyllabusOpen(false), modalRef);

  if (!isSyllabusOpen || !activeTrack || !activeLevelData) return null;

  const totalHours = activeLevelData.modules.reduce((sum, m) => sum + m.hours, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="syllabus-modal-title"
      onClick={() => setIsSyllabusOpen(false)}
    >
      <div
        ref={modalRef}
        className="bg-white border border-neutral-300 rounded-xs max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 bg-slate-50">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-blue-50 text-brand border border-blue-200">
                {activeLevelData.level}
              </span>
              <span className="font-mono text-xs text-slate-600">
                {activeLevelData.format_label} • {totalHours} Total Hours
              </span>
            </div>
            <h2 id="syllabus-modal-title" className="mt-1.5 text-lg font-bold text-slate-900">
              {activeTrack.title} — Full Syllabus
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsSyllabusOpen(false)}
            aria-label="Close syllabus modal"
            className="w-8 h-8 inline-flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div className="p-4 rounded-md bg-slate-50 border border-slate-200">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Mandatory Capstone Deliverable
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {activeLevelData.capstone_title}
            </p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {activeLevelData.capstone_description}
            </p>
          </div>

          <div className="space-y-3">
            {activeLevelData.modules.map((mod) => (
              <div
                key={mod.phase_number}
                className="border border-slate-200 rounded-md p-4 bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-brand bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                      Phase {mod.phase_number}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900">{mod.title}</h3>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {mod.hours} hrs
                  </span>
                </div>

                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {mod.topics.map((topic) => (
                    <li
                      key={topic}
                      className="text-xs text-slate-700 bg-slate-50 border border-slate-100 rounded px-2.5 py-1.5"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600">
                  <FileCheck2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-medium text-slate-800">Hands-on Assignment:</strong>{' '}
                    {mod.assignment}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            Small-group live batches available in K.Puthur, Madurai &amp; Live Online.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsSyllabusOpen(false);
              openEnquiryModal('Explore Full Syllabus', 'Madurai Campus');
            }}
            className="px-4 py-2 rounded-lg bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Enquire for This Batch
          </button>
        </div>
      </div>
    </div>
  );
}
