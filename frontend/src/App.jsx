import { ArrowUpRight } from 'lucide-react';
import { CurriculumProvider, useCurriculum } from './context/CurriculumContext';
import Header from './components/layout/Header';
import HeroSection from './components/hero/HeroSection';
import AfterHeroBand from './components/sections/AfterHeroBand';
import TrendingCoursesSection from './components/sections/TrendingCoursesSection';
import CurriculumSection from './components/sections/CurriculumSection';
import KeyFeaturesSection from './components/sections/KeyFeaturesSection';
import ProjectsSection from './components/sections/ProjectsSection';
import OutcomesSection from './components/sections/OutcomesSection';
import WhyIITSection from './components/sections/WhyIITSection';
import AIFluentSection from './components/sections/AIFluentSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import AdmissionsSection from './components/sections/AdmissionsSection';
import FAQSection from './components/sections/FAQSection';
import WorkshopsPage from './components/sections/WorkshopsPage';
import CorporatePage from './components/sections/CorporatePage';
import CoursePage from './components/sections/CoursePage';
import AdminPage from './components/sections/AdminPage';
import StudentPage from './components/sections/StudentPage';
import Footer from './components/layout/Footer';
import SyllabusModal from './components/modals/SyllabusModal';
import SearchModal from './components/modals/SearchModal';
import EnquiryModal from './components/modals/EnquiryModal';
import BookDemoModal from './components/modals/BookDemoModal';
import AskIITWidget from './components/modals/AskIITWidget';

function MainContent() {
  const { activePage } = useCurriculum();

  if (activePage === 'workshops') {
    return (
      <main className="flex-1">
        <WorkshopsPage />
      </main>
    );
  }

  if (activePage === 'corporate') {
    return (
      <main className="flex-1">
        <CorporatePage />
      </main>
    );
  }

  if (activePage === 'course') {
    return (
      <main className="flex-1">
        <CoursePage />
      </main>
    );
  }

  if (activePage === 'admin') {
    return (
      <main className="flex-1">
        <AdminPage />
      </main>
    );
  }

  if (activePage === 'student') {
    return (
      <main className="flex-1">
        <StudentPage />
      </main>
    );
  }

  return (
    <main className="flex-1">
      <HeroSection />
      <AfterHeroBand />
      <TrendingCoursesSection />
      <CurriculumSection />
      <KeyFeaturesSection />
      <ProjectsSection />
      <OutcomesSection />
      <WhyIITSection />
      <AIFluentSection />
      <TestimonialsSection />
      <AdmissionsSection />
      <FAQSection />
    </main>
  );
}

function StickyBottomCallBar() {
  const { activePage, openEnquiryModal } = useCurriculum();

  if (activePage !== 'home') return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-30 bg-[#111111] border-t-2 border-brand py-3 px-4 text-center">
      <p className="text-xs sm:text-sm text-slate-200 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span>Discover new high-demand engineering batches! Talk to us at</span>
        <a
          href="tel:+917708697677"
          className="font-mono font-bold text-white hover:underline"
        >
          +91 77086 97677
        </a>
        <span>or</span>
        <button
          type="button"
          onClick={() => openEnquiryModal('Advisor Callback', 'Madurai Campus')}
          className="inline-flex items-center gap-1 font-bold text-accent underline underline-offset-4 hover:text-yellow-300 cursor-pointer transition-colors"
        >
          <span>Request a Call</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </p>
    </div>
  );
}

export default function App() {
  return (
    <CurriculumProvider>
      <AppShell />
    </CurriculumProvider>
  );
}

function AppShell() {
  const { activePage, currentUser } = useCurriculum();
  const isAdminWorkspace = activePage === 'admin' && currentUser?.role === 'admin';

  if (isAdminWorkspace) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-tint text-slate-900">
        <MainContent />
        <SyllabusModal />
        <SearchModal />
        <EnquiryModal />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 pb-12">
      <Header />
      <MainContent />
      <Footer />

      <StickyBottomCallBar />
      <AskIITWidget />
      <SyllabusModal />
      <SearchModal />
      <BookDemoModal />
      <EnquiryModal />
    </div>
  );
}
