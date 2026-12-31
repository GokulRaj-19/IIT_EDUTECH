import { useState } from 'react';
import { PhoneCall, Plus, X } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const FAQ_CATEGORIES = [
  {
    id: 'program',
    label: 'Program',
    items: [
      {
        q: 'What is IIT Academy?',
        a: 'IIT Academy is the education wing of Inovate Solution Technology. It offers practical, hands-on software and technology training built inside an active IT company environment.',
      },
      {
        q: 'How is this different from a regular coaching centre?',
        a: 'Instead of memorizing theory slides, learners focus on real engineering workflows, debugging, structured practice, and building working applications.',
      },
      {
        q: 'Do I need prior coding experience to join?',
        a: 'No. Structured starting paths are available for complete beginners as well as learners who already have foundational knowledge.',
      },
    ],
  },
  {
    id: 'curriculum',
    label: 'Curriculum & Projects',
    items: [
      {
        q: 'Which courses are offered at IIT Academy?',
        a: 'We cover development, full stack, backend, cloud & DevOps, data & AI, UI/UX, mobile apps, software testing, cybersecurity, and core electronics.',
      },
      {
        q: 'Will I build real projects during the course?',
        a: 'Yes. Every track emphasizes practical implementation inspired by real-world systems so you leave with concrete working proof of your skills.',
      },
      {
        q: 'How is my progress reviewed?',
        a: 'Progress is evaluated through working builds, code reviews, and practical walkthroughs rather than rote memorization or written exams.',
      },
    ],
  },
  {
    id: 'careers',
    label: 'Careers & Certificate',
    items: [
      {
        q: 'Will I receive a certificate after completion?',
        a: 'Yes. Learners who complete and present their reviewed project receive a verified completion credential backed by Inovate Solution Technology.',
      },
      {
        q: 'What kind of career preparation is included?',
        a: 'We support learners with portfolio reviews, resume and GitHub guidance, and mock technical discussions focused on explaining real project work.',
      },
      {
        q: 'What roles can I prepare for?',
        a: 'Depending on your chosen course, you can build toward roles in full stack development, backend & cloud, data & AI, UI/UX, mobile apps, or QA testing.',
      },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions & Batches',
    items: [
      {
        q: 'Are batches available online as well as on-campus?',
        a: 'Yes. Both on-campus and live interactive online options are available. Speak with our team to check upcoming batch schedules.',
      },
      {
        q: 'How do I know which course fits me best?',
        a: 'Submit a quick enquiry through the Admissions form above or request a callback. Our team will suggest the right track based on your background and goal.',
      },
      {
        q: 'How does the enrollment process work?',
        a: 'It takes three simple steps: submit an enquiry, speak with our team to confirm your level and schedule, and complete registration to start.',
      },
    ],
  },
];

const FAQ_CATEGORY_ORDER = [
  { id: 'program', label: 'Program' },
  { id: 'curriculum', label: 'Curriculum & Projects' },
  { id: 'careers', label: 'Careers & Certificate' },
  { id: 'admissions', label: 'Admissions & Batches' },
];

export default function FAQSection() {
  const { faqs, sectionHeaders, sectionMeta, openEnquiryModal } = useCurriculum();
  const [activeCatId, setActiveCatId] = useState(FAQ_CATEGORY_ORDER[0].id);
  const [openSet, setOpenSet] = useState(() => new Set());

  const categories = FAQ_CATEGORY_ORDER.map((cat) => ({
    ...cat,
    items: faqs.filter((item) => item.category === cat.label),
  }));

  const activeCategory =
    categories.find((cat) => cat.id === activeCatId) || categories[0];
  const allExpanded =
    activeCategory.items.length > 0 &&
    openSet.size === activeCategory.items.length;

  const handleSelectCategory = (id) => {
    setActiveCatId(id);
    setOpenSet(new Set());
  };

  const toggleItem = (idx) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const toggleExpandAll = () => {
    if (allExpanded) {
      setOpenSet(new Set());
    } else {
      setOpenSet(new Set(activeCategory.items.map((_, idx) => idx)));
    }
  };

  return (
    <section
      id="faq"
      className="scroll-mt-[68px] bg-white border-b border-slate-200 min-h-[calc(100vh-116px)] flex flex-col justify-center"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header Row + Expand All Toggle */}
        <div className="pb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              {sectionHeaders.faq?.eyebrow || 'FREQUENTLY ASKED QUESTIONS'}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#111111] tracking-tight">
              {sectionHeaders.faq?.title || 'Got Questions? We’ve Got Answers'}
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleExpandAll}
            className="self-start sm:self-auto px-4 py-2 rounded-lg border border-accent/60 bg-accent-soft hover:bg-accent text-xs font-bold text-[#111111] transition-colors cursor-pointer"
          >
            {allExpanded
              ? sectionMeta.faqCollapseLabel || 'Collapse all'
              : sectionMeta.faqExpandLabel || 'Expand all'}
          </button>
        </div>

        {/* Category Sidebar + Spaced Bordered Accordions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Vertical Category Tabs */}
          <nav
            aria-label="FAQ Categories"
            className="lg:col-span-3 flex lg:flex-col overflow-x-auto lg:overflow-visible gap-1 lg:gap-0 border-b lg:border-b-0 border-slate-200 pb-3 lg:pb-0"
          >
            {categories.map((cat) => {
              const isActive = cat.id === activeCatId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`relative shrink-0 lg:w-full text-left px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FEF2F2] text-brand font-semibold'
                      : 'text-slate-600 hover:text-[#111111] hover:bg-surface-tint'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute left-0 top-0 bottom-0 w-[3px] bg-brand"
                    />
                  )}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="lg:hidden absolute inset-x-0 bottom-0 h-[2px] bg-brand"
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </nav>

          {/* Right Question Cards + Still Have Doubts Strip */}
          <div className="lg:col-span-9">
            <div className="space-y-3">
              {activeCategory.items.map((item, idx) => {
                const isOpen = openSet.has(idx);
                return (
                  <div
                    key={item.q}
                    className={`border transition-colors ${
                      isOpen
                        ? 'border-slate-300 bg-white'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span
                        className={`text-base font-semibold leading-snug transition-colors ${
                          isOpen ? 'text-brand' : 'text-[#111111]'
                        }`}
                      >
                        <span className="font-mono text-sm mr-2 text-brand/80">
                          {idx + 1}.
                        </span>
                        {item.q}
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'border-brand text-brand bg-[#FEF2F2]'
                            : 'border-slate-300 text-slate-500'
                        }`}
                      >
                        {isOpen ? (
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed max-w-3xl">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Compact Callback Strip (Reference Style) */}
            <div className="mt-6 border border-red-200 bg-[#FEF2F2] px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-base font-bold text-[#111111]">
                  {sectionMeta.faqCtaTitle}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                  {sectionMeta.faqCtaSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEnquiryModal('Advisor Callback', 'Madurai Campus')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{sectionMeta.faqCtaBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
