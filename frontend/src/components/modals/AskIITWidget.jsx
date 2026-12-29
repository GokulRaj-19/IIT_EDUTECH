import { useState } from 'react';
import { MessageSquare, Phone, Send, X } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const QUICK_TOPICS = [
  {
    q: 'Where is the campus located?',
    a: 'Our training lab is inside Inovate Solution Technology at K.Puthur, Madurai (Mon–Sat, 9:00 AM – 6:00 PM). Live Online batches are also available.',
  },
  {
    q: 'Do batches include IT company internships?',
    a: 'Yes. Top performers from each small-group batch get direct internship & live product project pathways with Inovate Solution Technology.',
  },
  {
    q: 'What tracks can I join?',
    a: 'Full Stack Web (React/Flask/Java), Data & AI, Cloud & DevOps, and Mobile (Flutter) across Beginner, Intermediate, and Advanced levels.',
  },
];

export default function AskIITWidget() {
  const { openEnquiryModal } = useCurriculum();
  const [open, setOpen] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);

  return (
    <div className="fixed bottom-16 right-5 z-30 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="Ask IIT Quick Help"
          className="w-80 sm:w-96 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
        >
          {/* Clean IST White Header */}
          <div className="bg-white border-b border-slate-200 px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                IIT Academy • Quick Help
              </p>
              <p className="text-sm font-bold text-slate-900">Ask IIT (K.Puthur, Madurai)</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Ask IIT"
              className="w-7 h-7 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-surface-tint">
            <div className="space-y-1.5">
              {QUICK_TOPICS.map((item, idx) => {
                const active = selectedIdx === idx;
                return (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${active
                      ? 'bg-blue-50 text-brand border-brand/40 font-semibold'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-brand/40 hover:text-brand'
                      }`}
                  >
                    {item.q}
                  </button>
                );
              })}
            </div>

            <div className="p-3.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 leading-relaxed">
              {QUICK_TOPICS[selectedIdx].a}
            </div>

            <div className="pt-1 flex items-center gap-2">
              <a
                href="https://wa.me/917708697677"
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-slate-300 bg-white hover:border-brand hover:text-brand text-slate-800 text-xs font-semibold transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openEnquiryModal('Advisor Callback', 'Madurai Campus');
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Book Call</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
      >
        <MessageSquare className="w-4 h-4" aria-hidden="true" />
        <span>Ask IIT</span>
      </button>
    </div>
  );
}
