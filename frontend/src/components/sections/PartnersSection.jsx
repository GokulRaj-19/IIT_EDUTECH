import { useCurriculum } from '../../context/CurriculumContext';

export default function PartnersSection() {
  const { partners, partnersHeader } = useCurriculum();

  return (
    <section
      id="partners"
      className="scroll-mt-[68px] bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* Clean Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              {partnersHeader?.eyebrow || 'OUR PATRONS & PARTNERS'}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
              {partnersHeader?.title || 'Organisations associated with IST'}
            </h2>
          </div>
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {String(partners.length).padStart(2, '0')} {partnersHeader?.countLabel || 'ORGANISATIONS'}
          </span>
        </div>

        {/* Crisp 7-Column Partner Logo Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {partners.map((partner) => (
            <div
              key={partner.id}
              title={partner.name}
              className="group bg-white rounded-xl border border-slate-200/90 hover:border-brand hover:shadow-sm p-3 h-28 flex items-center justify-center transition-all duration-200"
            >
              <img
                src={partner.image}
                alt={partner.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
