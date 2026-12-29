import { useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const UNIFORM_PROJECT_IMAGE = '/projects/hospital-management.jpg';

const getProjectImage = (project) =>
  project?.image && project.image.startsWith('data:')
    ? project.image
    : UNIFORM_PROJECT_IMAGE;

export default function ProjectsSection() {
  const { projects, projectsHeader, openEnquiryModal } = useCurriculum();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [modalProject, setModalProject] = useState(null);

  const safeIndex = projects.length > 0 ? Math.min(featuredIndex, projects.length - 1) : 0;
  const featured = projects[safeIndex] || projects[0];

  const goPrev = () => {
    setFeaturedIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goNext = () => {
    setFeaturedIndex((prev) => (prev + 1) % projects.length);
  };

  if (!featured) return null;

  return (
    <section id="projects" className="scroll-mt-[68px] bg-white border-b border-slate-200 overflow-hidden">
      {/* Compact Editorial Projects Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-brand">
            {projectsHeader?.eyebrow || 'PROJECTS'}
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight leading-tight">
            {projectsHeader?.title || 'Real-world systems you learn to build'}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => openEnquiryModal('Project Training Details', 'Madurai Campus')}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-[#111111] hover:bg-brand text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <span>{projectsHeader?.ctaBtn || 'Talk to our team'}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Signature 50 / 50 Editorial Spotlight Diptych */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[440px] lg:min-h-[500px]">
        {/* Left Half — Warm Architectural Canvas with Framed Project Photo */}
        <div className="relative bg-[#FAF6F6] border-b lg:border-b-0 lg:border-r border-slate-200/80 flex items-center justify-center p-10 sm:p-14 lg:p-16 overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 400 400"
            fill="none"
            className="pointer-events-none absolute inset-0 w-full h-full text-brand/[0.08]"
          >
            <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="210" stroke="currentColor" strokeWidth="1" />
            <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.8" />
          </svg>

          <div className="relative z-10 w-full max-w-md flex flex-col items-center">
            <div className="w-full flex items-center justify-between gap-4 mb-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Project {featured.num}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-brand">
                {featured.category}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setModalProject(featured)}
              className="group relative w-full aspect-[16/10] bg-white rounded-sm shadow-[0_18px_40px_rgba(17,17,17,0.08)] border border-slate-200 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <img
                src={getProjectImage(featured)}
                alt={`${featured.title} preview`}
                className="w-full h-full object-contain p-3 sm:p-5 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </button>

            <p className="mt-3 text-[11px] text-slate-400 tracking-wide">
              {projectsHeader?.imageHint || 'Click image to inspect architecture details'}
            </p>
          </div>
        </div>

        {/* Right Half — Crimson Architectural Backdrop + Centered Floating White Card */}
        <div
          className="relative flex items-center justify-center p-10 sm:p-14 lg:p-16 overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(145deg, rgba(112, 16, 16, 0.80) 0%, rgba(163, 22, 22, 0.65) 55%, rgba(65, 12, 12, 0.84) 100%), url('/admin-red-bg.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="relative z-10 w-full max-w-sm bg-white rounded-sm shadow-[0_24px_50px_rgba(0,0,0,0.22)] p-8 sm:p-10 text-left">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-brand">
              {featured.num} · {featured.category}
            </p>
            <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight leading-snug">
              {featured.title}
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {featured.description}
            </p>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setModalProject(featured)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] hover:text-brand transition-colors cursor-pointer"
              >
                <span>{projectsHeader?.viewDetailsLabel || 'View details'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {projects.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[11px] text-slate-400 mr-1">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous project"
                    className="w-8 h-8 rounded-full border border-slate-200 hover:border-brand hover:text-brand text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next project"
                    className="w-8 h-8 rounded-full border border-slate-200 hover:border-brand hover:text-brand text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Clean Project Details Modal */}
      {modalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setModalProject(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] bg-[#FAF6F6] border-b border-slate-200 flex items-center justify-center p-5 relative">
              <img
                src={getProjectImage(modalProject)}
                alt={`${modalProject.title} preview`}
                className="max-h-full max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-brand flex items-center justify-center cursor-pointer shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-brand">
                Project {modalProject.num} · {modalProject.category}
              </p>
              <h3 id="project-modal-title" className="mt-1.5 text-2xl font-bold text-[#111111]">
                {modalProject.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {modalProject.description}
              </p>
              {modalProject.details && (
                <p className="mt-3 text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
                  {modalProject.details}
                </p>
              )}

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#111111] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = modalProject.title;
                    setModalProject(null);
                    openEnquiryModal(`Project: ${title}`, 'Madurai Campus');
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>{projectsHeader?.modalCtaBtn || 'Ask about this build'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
