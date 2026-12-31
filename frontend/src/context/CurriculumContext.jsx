import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchTracks } from '../api/client';
import { FALLBACK_TRACKS } from '../data/fallbackCurriculum';
import { IST_COURSES } from '../data/istCourses';

const CurriculumContext = createContext(null);

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const DEFAULT_HERO = {
  eyebrow: 'LEARN INSIDE AN ACTIVE IT COMPANY',
  headlineTop: 'Skip classroom slides.',
  headlineLine2Prefix: 'Ship',
  headlineHighlight: 'real production software',
  sublineLead: 'The skill gap compounds.',
  sublineBody: 'Strong technical foundations, production systems, and mentorship',
  companyName: 'Inovate Solution Technology',
  locationSuffix: '— K.Puthur, Madurai.',
  primaryBtn: 'Explore Courses',
  primaryBtnLink: '#courses',
  secondaryBtn: 'Admissions',
  secondaryBtnLink: '#admissions',
  marqueeLabel: 'PROGRAMS',
};

const DEFAULT_SECTION_META = {
  whyIitSubtitle: 'Four simple steps to learn, build, and track progress on IST Learn.',
  careersNote: 'Includes portfolio reviews, resume guidance, and mock technical rounds.',
  careersCta: 'Talk to our team',
  admissionsSubtitle:
    'Practical training, project reviews, and direct guidance inside Inovate Solution Technology.',
  admissionsFormTitle: 'Talk to Our Advisor',
  admissionsFormBtn: 'Request a Call',
  admissionsDisclaimer:
    'By submitting this form, you agree to be contacted by IIT Academy via call, email, or WhatsApp regarding admissions.',
  faqCtaTitle: 'Still having doubts regarding program details?',
  faqCtaSubtitle: 'Reach out to the team for more information.',
  faqCtaBtn: 'Request a Callback',
};

const DEFAULT_SECTION_HEADERS = {
  courses: { eyebrow: 'COURSE', title: 'Courses at IIT Academy' },
  outcomes: { eyebrow: 'OUTCOMES', title: 'What you actually walk away with' },
  whyIit: { eyebrow: 'HOW IT WORKS', title: 'How IST Learn works for you' },
  careers: { eyebrow: 'CAREERS', title: 'Roles you build toward' },
  admissions: { eyebrow: 'ADMISSIONS', title: 'Learn Software Where Real Systems Are Built.' },
  faq: { eyebrow: 'FREQUENTLY ASKED QUESTIONS', title: 'Got Questions? We’ve Got Answers' },
};

const DEFAULT_PROJECTS_HEADER = {
  eyebrow: 'PROJECTS',
  title: 'Real-world systems you learn to build',
  ctaBtn: 'Talk to our team',
  imageHint: 'Click image to inspect architecture details',
  viewDetailsLabel: 'View details',
  modalCtaBtn: 'Ask about this build',
};

export const DEFAULT_PROJECTS = [
  {
    id: 'lms',
    num: '01',
    category: 'Education System',
    title: 'LMS',
    image: '/projects/hospital-management.jpg',
    description: 'A structured home for teaching, course delivery, and learner progress tracking.',
    details:
      'Learn how to architect a role-based Learning Management System covering course authoring, batch scheduling, assignment workflows, and learner analytics.',
  },
  {
    id: 'event-ticketing',
    num: '02',
    category: 'Event Platform',
    title: 'Event & Ticketing',
    image: '/projects/hospital-management.jpg',
    description: 'From online registration and seat management to a well-organized event.',
    details:
      'Explore end-to-end event workflows including registration forms, automated ticket generation, QR check-in validation, and organizer dashboards.',
  },
  {
    id: 'pdf-studio',
    num: '03',
    category: 'Document Utility',
    title: 'PDF Studio',
    image: '/projects/hospital-management.jpg',
    description: 'Manage, merge, split, compress, and organize PDF documents cleanly.',
    details:
      'Understand server-side file processing pipelines for merging, splitting, compressing, and safely delivering document downloads at scale.',
  },
  {
    id: 'flip-book',
    num: '04',
    category: 'Interactive Media',
    title: 'Flip Book',
    image: '/projects/hospital-management.jpg',
    description: 'Convert standard PDFs into interactive digital flipbooks for the web.',
    details:
      'Build responsive page-turning document viewers with asset optimization, lazy page rendering, and clean reading controls.',
  },
  {
    id: 'billing-pos',
    num: '05',
    category: 'Business Software',
    title: 'Billing & POS',
    image: '/projects/hospital-management.jpg',
    description: 'Keep the sales desk, invoicing, and stock records completely in step.',
    details:
      'Work through transactional billing models, GST-ready invoice generation, inventory updates, and reliable relational database design.',
  },
];

export const DEFAULT_OUTCOMES = [
  {
    num: '01',
    label: 'Build',
    title: 'Ship Working Software',
    description:
      'Move from syntax exercises to complete, functioning applications built end to end and ready to demo live.',
    deliverable: 'Deployed Live Project',
    proof: 'Working UI, backend logic, and clean setup verified in review.',
  },
  {
    num: '02',
    label: 'Practice',
    title: 'Think Like an Engineer',
    description:
      'Break down real problems, debug methodically, and write maintainable code under practical reviews.',
    deliverable: 'Reviewed Code Repository',
    proof: 'Version control history, structured commits, and peer feedback.',
  },
  {
    num: '03',
    label: 'Verify',
    title: 'Verified Proof of Work',
    description:
      'Earn a project-reviewed certificate from Inovate Solution Technology backed by what you actually built.',
    deliverable: 'IST Verified Credential',
    proof: 'Issued only after completing and defending your working build.',
  },
  {
    num: '04',
    label: 'Launch',
    title: 'Ready for What’s Next',
    description:
      'Walk into internships, interviews, or freelance work with real examples you can open and explain.',
    deliverable: 'Interview-Ready Portfolio',
    proof: 'Clear architecture walkthroughs and real project trade-offs.',
  },
];

export const DEFAULT_PILLARS = [
  {
    num: '01',
    title: 'Open the Workspace',
    description:
      'Access the IST Learn LMS platform directly through your web browser with secure role-based access.',
    stages: 'Browser, Sign in, Workspace, Ready',
  },
  {
    num: '02',
    title: 'Setup Courses and Learners',
    description:
      'Configure structured paths across Full Stack, Cloud, AI, and Data tracks and enroll learners cleanly.',
    terminalLine1: 'tracks: full-stack, cloud, ai',
    terminalStatus1: '✓ ready',
    terminalLine2: 'roles: admin · mentor · student',
    terminalStatus2: 'active',
  },
  {
    num: '03',
    title: 'Teach and Learn',
    description:
      'Deliver structured lessons, digital materials, and practical assignments built around real-world skills.',
    checklist: 'Structured lessons & modules, Practical exercises & labs, Assignment submissions',
  },
  {
    num: '04',
    title: 'Track Progress',
    description:
      'Monitor learner activities, submissions, and course milestones so mentors and students stay aligned.',
    chips: 'Activity: Live learner status, Review: Submission checks, Next: Milestone planning',
  },
];

export const DEFAULT_CAREERS = [
  {
    title: 'Full Stack Developer',
    note: 'Web apps, APIs, and databases.',
    skills: 'Frontend UI, REST APIs, Databases, Deployment',
    color: 'red',
    icon: 'layers',
  },
  {
    title: 'Backend & Cloud Engineer',
    note: 'Server logic and cloud systems.',
    skills: 'Server Logic, APIs & Auth, Cloud Systems, CI/CD',
    color: 'black',
    icon: 'server',
  },
  {
    title: 'Data & AI Associate',
    note: 'Analysis, dashboards, and ML basics.',
    skills: 'Data Analysis, Dashboards, Python / SQL, ML Basics',
    color: 'crimson',
    icon: 'database',
  },
  {
    title: 'UI/UX & Frontend Designer',
    note: 'Clean, responsive user interfaces.',
    skills: 'Wireframing, Design Systems, Responsive UI, Prototyping',
    color: 'slate',
    icon: 'palette',
  },
  {
    title: 'Mobile App Developer',
    note: 'Cross-platform mobile applications.',
    skills: 'Mobile UI, State Handling, API Integration, Testing',
    color: 'bright-red',
    icon: 'smartphone',
  },
  {
    title: 'QA & Testing Engineer',
    note: 'Test planning and release quality.',
    skills: 'Test Planning, Automation, Bug Tracking, Release QA',
    color: 'charcoal',
    icon: 'shield',
  },
];

export const DEFAULT_KEY_FEATURES = [
  { title: 'Expert Trainers', description: 'Learn directly from practicing engineers with hands-on experience building production software.' },
  { title: 'Real-Time Projects', description: 'Gain practical exposure by architecting, coding, and reviewing working applications end to end.' },
  { title: 'IST Certification', description: 'Earn a project-verified credential from Inovate Solution Technology that proves what you built.' },
  { title: 'Affordable Fees', description: 'Practical, industry-aligned courses structured to stay accessible for students and freshers.' },
  { title: 'Flexible Learning', description: 'Choose between on-campus Madurai batches and live interactive online learning sessions.' },
  { title: 'Career Support', description: 'Portfolio reviews, resume guidance, and mock technical rounds to prepare you for interviews.' },
];

export const DEFAULT_KEY_FEATURES_HEADER = {
  eyebrow: 'TRAINING STANDARDS',
  title: 'Key Features',
  subtitle: 'IIT Academy equips learners with industry-relevant skills through mentor-led, build-first engineering training.',
  ctaTitlePrefix: 'Upskill at',
  ctaHighlight: 'IIT Academy',
  ctaTitleSuffix: 'and Build Real Software',
  ctaSubtitle: 'Speak directly with our team to pick the right course and upcoming batch.',
  ctaBtn: 'Request a Call Back',
};

export const DEFAULT_AI_EDGE = [
  { icon: 'code', title: '01 · Open the Workspace', description: 'Access the IST Learn LMS platform directly through your web browser with secure role-based login.' },
  { icon: 'cpu', title: '02 · Setup Courses & Learners', description: 'Configure structured paths across Full Stack, Cloud, AI, and Data tracks and enroll learners cleanly.' },
  { icon: 'sparkles', title: '03 · Teach and Learn', description: 'Deliver structured lessons, digital materials, and practical assignments built around real-world skills.' },
  { icon: 'rocket', title: '04 · Track Progress', description: 'Monitor learner activities, assignment submissions, and course milestones to plan what comes next.' },
];

export const DEFAULT_AI_EDGE_HEADER = {
  eyebrow: 'HOW IT WORKS',
  title: 'How IST Learn works for you.',
  subtitle: 'A simple four-step workflow — open your browser workspace, set up courses and learners, teach and learn through hands-on lessons, and track progress.',
  toolsLabel: 'Tools you’ll learn with us:',
  tools: 'Python, Java, React, PostgreSQL, AWS, Azure, Docker, Linux, Flutter, Power BI, Git & GitHub, AI Copilots',
};

export const DEFAULT_PARTNERS = [
  { id: 1, name: 'Otomatiks', image: '/partners/partner-01.png' },
  { id: 2, name: 'Book Buddy', image: '/partners/partner-02.png' },
  { id: 3, name: 'SBI', image: '/partners/partner-03.png' },
  { id: 4, name: 'SRET Excel', image: '/partners/partner-04.png' },
  { id: 5, name: 'Nandha Polytechnic College', image: '/partners/partner-05.png' },
  { id: 6, name: 'Mech Zone', image: '/partners/partner-06.png' },
  { id: 7, name: 'Solamalai College of Engineering', image: '/partners/partner-07.png' },
  { id: 8, name: 'First Choice Supplies', image: '/partners/partner-08.png' },
  { id: 9, name: 'Sharvesh Tours & Travels', image: '/partners/partner-09.png' },
  { id: 10, name: 'NB Media Tech', image: '/partners/partner-10.png' },
  { id: 11, name: 'DreamLand Entertainment', image: '/partners/partner-11.png' },
  { id: 12, name: 'Robotica-26', image: '/partners/partner-12.png' },
  { id: 13, name: 'WizInoa', image: '/partners/partner-13.png' },
  { id: 14, name: 'Fatima Michael College of Engg. & Tech.', image: '/partners/partner-14.png' },
  { id: 15, name: 'Navogo', image: '/partners/partner-15.png' },
  { id: 16, name: 'Glitter Women Fashion World', image: '/partners/partner-16.png' },
  { id: 17, name: 'SK Kids Play School', image: '/partners/partner-17.png' },
  { id: 18, name: 'Gnanamani Autonomous', image: '/partners/partner-18.png' },
  { id: 19, name: 'A.K.T. Memorial College of Engg. & Tech.', image: '/partners/partner-19.png' },
  { id: 20, name: 'Vithaigal Iyakkam', image: '/partners/partner-20.png' },
  { id: 21, name: 'QBee Academy', image: '/partners/partner-21.png' },
];

export const DEFAULT_PARTNERS_HEADER = {
  eyebrow: 'OUR PATRONS & PARTNERS',
  title: 'Organisations associated with IST',
  countLabel: 'ORGANISATIONS',
};

export const DEFAULT_ADMISSIONS = [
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

export const DEFAULT_FAQS = [
  {
    category: 'Program',
    q: 'What is IIT Academy?',
    a: 'IIT Academy is the education wing of Inovate Solution Technology. It offers practical, hands-on software and technology training built inside an active IT company environment.',
  },
  {
    category: 'Program',
    q: 'How is this different from a regular coaching centre?',
    a: 'Instead of memorizing theory slides, learners focus on real engineering workflows, debugging, structured practice, and building working applications.',
  },
  {
    category: 'Program',
    q: 'Do I need prior coding experience to join?',
    a: 'No. Structured starting paths are available for complete beginners as well as learners who already have foundational knowledge.',
  },
  {
    category: 'Curriculum & Projects',
    q: 'Which courses are offered at IIT Academy?',
    a: 'We cover development, full stack, backend, cloud & DevOps, data & AI, UI/UX, mobile apps, software testing, cybersecurity, and core electronics.',
  },
  {
    category: 'Curriculum & Projects',
    q: 'Will I build real projects during the course?',
    a: 'Yes. Every track emphasizes practical implementation inspired by real-world systems so you leave with concrete working proof of your skills.',
  },
  {
    category: 'Curriculum & Projects',
    q: 'How is my progress reviewed?',
    a: 'Progress is evaluated through working builds, code reviews, and practical walkthroughs rather than rote memorization or written exams.',
  },
  {
    category: 'Careers & Certificate',
    q: 'Will I receive a certificate after completion?',
    a: 'Yes. Learners who complete and present their reviewed project receive a verified completion credential backed by Inovate Solution Technology.',
  },
  {
    category: 'Careers & Certificate',
    q: 'What kind of career preparation is included?',
    a: 'We support learners with portfolio reviews, resume and GitHub guidance, and mock technical discussions focused on explaining real project work.',
  },
  {
    category: 'Careers & Certificate',
    q: 'What roles can I prepare for?',
    a: 'Depending on your chosen course, you can build toward roles in full stack development, backend & cloud, data & AI, UI/UX, mobile apps, or QA testing.',
  },
  {
    category: 'Admissions & Batches',
    q: 'Are batches available online as well as on-campus?',
    a: 'Yes. Both on-campus and live interactive online options are available. Speak with our team to check upcoming batch schedules.',
  },
  {
    category: 'Admissions & Batches',
    q: 'How do I know which course fits me best?',
    a: 'Submit a quick enquiry through the Admissions form above or request a callback. Our team will suggest the right track based on your background and goal.',
  },
  {
    category: 'Admissions & Batches',
    q: 'How does the enrollment process work?',
    a: 'It takes three simple steps: submit an enquiry, speak with our team to confirm your level and schedule, and complete registration to start.',
  },
];

const DEFAULT_CONTACT = {
  company: 'Inovate Solution Technology',
  addressLine1: 'K.Puthur, Madurai',
  addressLine2: 'Tamil Nadu 625007',
  phone: '+91 77086 97677',
  email: 'ist@inovatesolutiontechnology.in',
  linkedin: 'https://www.linkedin.com/in/inovate-solution-technology/',
  instagram: 'https://www.instagram.com/inovatesolutiontechnology/',
  whatsapp: 'https://wa.me/917708697677',
  website: 'https://www.inovatesolutiontechnology.in/',
  copyright: 'IIT Academy · Inovate Solution Technology',
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function CurriculumProvider({ children }) {
  const [tracks, setTracks] = useState(FALLBACK_TRACKS);
  const [isUsingLiveApi, setIsUsingLiveApi] = useState(false);
  const [courses, setCourses] = useState(() => readStorage('iit_courses', IST_COURSES));
  const [sectionMeta, setSectionMeta] = useState(() => ({
    ...DEFAULT_SECTION_META,
    ...readStorage('iit_section_meta', {}),
  }));
  const [sectionHeaders, setSectionHeaders] = useState(() => ({
    ...DEFAULT_SECTION_HEADERS,
    ...readStorage('iit_section_headers', {}),
  }));
  const [projectsHeader, setProjectsHeader] = useState(() => ({
    ...DEFAULT_PROJECTS_HEADER,
    ...readStorage('iit_projects_header', {}),
  }));
  const [projects, setProjects] = useState(() => {
    const saved = readStorage('iit_projects', null);
    if (!Array.isArray(saved) || saved.length === 0) return DEFAULT_PROJECTS;
    return saved.slice(0, 5);
  });
  const [outcomes, setOutcomes] = useState(() => readStorage('iit_outcomes', DEFAULT_OUTCOMES));
  const [pillars, setPillars] = useState(() => readStorage('iit_how_it_works', DEFAULT_PILLARS));
  const [careers, setCareers] = useState(() => {
    const saved = readStorage('iit_careers', null);
    if (!Array.isArray(saved) || saved.length === 0) return DEFAULT_CAREERS;
    return saved.map((item, idx) => ({
      ...(DEFAULT_CAREERS[idx] || {}),
      ...item,
    }));
  });
  const [keyFeatures, setKeyFeatures] = useState(() => readStorage('iit_key_features', DEFAULT_KEY_FEATURES));
  const [keyFeaturesHeader, setKeyFeaturesHeader] = useState(() => ({
    ...DEFAULT_KEY_FEATURES_HEADER,
    ...readStorage('iit_key_features_header', {}),
  }));
  const [aiEdge, setAiEdge] = useState(() => readStorage('iit_how_it_works_edge', DEFAULT_AI_EDGE));
  const [aiEdgeHeader, setAiEdgeHeader] = useState(() => ({
    ...DEFAULT_AI_EDGE_HEADER,
    ...readStorage('iit_how_it_works_edge_header', {}),
  }));
  const [partners, setPartners] = useState(() => readStorage('iit_partners', DEFAULT_PARTNERS));
  const [partnersHeader, setPartnersHeader] = useState(() => ({
    ...DEFAULT_PARTNERS_HEADER,
    ...readStorage('iit_partners_header', {}),
  }));
  const [admissionSteps, setAdmissionSteps] = useState(() => readStorage('iit_admissions', DEFAULT_ADMISSIONS));
  const [faqs, setFaqs] = useState(() => readStorage('iit_faqs', DEFAULT_FAQS));
  const [contactInfo, setContactInfo] = useState(() => {
    const saved = readStorage('iit_contact', {});
    return {
      ...DEFAULT_CONTACT,
      ...saved,
      linkedin:
        !saved.linkedin || saved.linkedin === 'https://www.linkedin.com'
          ? DEFAULT_CONTACT.linkedin
          : saved.linkedin,
      website:
        !saved.website || saved.website === '#home'
          ? DEFAULT_CONTACT.website
          : saved.website,
      instagram:
        !saved.instagram || saved.instagram === 'https://www.instagram.com'
          ? DEFAULT_CONTACT.instagram
          : saved.instagram,
      whatsapp: DEFAULT_CONTACT.whatsapp,
    };
  });
  const [heroContent, setHeroContent] = useState(() => ({
    ...DEFAULT_HERO,
    ...readStorage('iit_hero', {}),
  }));
  const [currentUser, setCurrentUser] = useState(() => readStorage('iit_user', null));

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem('iit_user', JSON.stringify(currentUser));
      } else {
        window.localStorage.removeItem('iit_user');
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [currentUser]);

  useEffect(() => {
    try { window.localStorage.setItem('iit_outcomes', JSON.stringify(outcomes)); } catch {}
  }, [outcomes]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_how_it_works', JSON.stringify(pillars)); } catch {}
  }, [pillars]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_careers', JSON.stringify(careers)); } catch {}
  }, [careers]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_key_features', JSON.stringify(keyFeatures)); } catch {}
  }, [keyFeatures]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_key_features_header', JSON.stringify(keyFeaturesHeader)); } catch {}
  }, [keyFeaturesHeader]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_how_it_works_edge', JSON.stringify(aiEdge)); } catch {}
  }, [aiEdge]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_how_it_works_edge_header', JSON.stringify(aiEdgeHeader)); } catch {}
  }, [aiEdgeHeader]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_partners', JSON.stringify(partners)); } catch {}
  }, [partners]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_partners_header', JSON.stringify(partnersHeader)); } catch {}
  }, [partnersHeader]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_admissions', JSON.stringify(admissionSteps)); } catch {}
  }, [admissionSteps]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_faqs', JSON.stringify(faqs)); } catch {}
  }, [faqs]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_contact', JSON.stringify(contactInfo)); } catch {}
  }, [contactInfo]);

  useEffect(() => {
    try { window.localStorage.setItem('iit_section_meta', JSON.stringify(sectionMeta)); } catch {}
  }, [sectionMeta]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_section_headers', JSON.stringify(sectionHeaders)); } catch {}
  }, [sectionHeaders]);
  useEffect(() => {
    try { window.localStorage.setItem('iit_projects_header', JSON.stringify(projectsHeader)); } catch {}
  }, [projectsHeader]);
  useEffect(() => {
    try {
      window.localStorage.setItem('iit_projects', JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem('iit_courses', JSON.stringify(courses));
    } catch {
      // Ignore storage quota errors
    }
  }, [courses]);

  useEffect(() => {
    try {
      window.localStorage.setItem('iit_hero', JSON.stringify(heroContent));
    } catch {
      // Ignore storage quota errors
    }
  }, [heroContent]);

  const initialParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const [activeTrackSlug, setActiveTrackSlug] = useState(
    initialParams.get('track') || FALLBACK_TRACKS[0].slug
  );
  const [activeLevel, setActiveLevel] = useState(
    LEVELS.includes(initialParams.get('level')) ? initialParams.get('level') : 'Beginner'
  );

  const initialPage = initialParams.get('page');
  const [activePage, setActivePage] = useState(
    initialPage === 'workshops' ||
      initialPage === 'corporate' ||
      initialPage === 'course' ||
      initialPage === 'admin' ||
      initialPage === 'student'
      ? initialPage
      : 'home'
  );
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [enquiryModal, setEnquiryModal] = useState({
    open: false,
    sourceCta: 'Enquire Now',
    defaultMode: 'Madurai Campus',
  });

  useEffect(() => {
    let mounted = true;
    fetchTracks()
      .then((apiTracks) => {
        if (mounted && Array.isArray(apiTracks) && apiTracks.length > 0) {
          setTracks(apiTracks);
          setIsUsingLiveApi(true);
        }
      })
      .catch(() => {
        // Fallback data keeps UI responsive when Flask/PostgreSQL is offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const pageParam = params.get('page');
      const trackParam = params.get('track');
      const levelParam = params.get('level');

      setActivePage(
        pageParam === 'workshops' ||
          pageParam === 'corporate' ||
          pageParam === 'course' ||
          pageParam === 'admin' ||
          pageParam === 'student'
          ? pageParam
          : 'home'
      );
      if (trackParam) setActiveTrackSlug(trackParam);
      if (LEVELS.includes(levelParam)) setActiveLevel(levelParam);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const syncUrl = (page, track, level, hash = '', push = false) => {
    const params = new URLSearchParams(window.location.search);
    params.set('track', track);
    params.set('level', level);
    if (
      page === 'workshops' ||
      page === 'corporate' ||
      page === 'course' ||
      page === 'admin' ||
      page === 'student'
    ) {
      params.set('page', page);
    } else {
      params.delete('page');
    }
    const hashSuffix = hash ? `#${hash}` : '';
    const newUrl = `${window.location.pathname}?${params.toString()}${hashSuffix}`;
    if (push) {
      window.history.pushState({ page, track, level }, '', newUrl);
    } else {
      window.history.replaceState({ page, track, level }, '', newUrl);
    }
  };

  useEffect(() => {
    syncUrl(activePage, activeTrackSlug, activeLevel, '', false);
  }, [activeTrackSlug, activeLevel]);

  const navigateTo = (page, hash = '', nextTrack = null) => {
    const targetTrack = nextTrack || activeTrackSlug;
    if (nextTrack) setActiveTrackSlug(nextTrack);
    setActivePage(page);
    syncUrl(page, targetTrack, activeLevel, hash, true);

    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeTrack = useMemo(
    () => tracks.find((t) => t.slug === activeTrackSlug) || tracks[0],
    [tracks, activeTrackSlug]
  );

  const activeLevelData = useMemo(
    () => activeTrack?.levels?.[activeLevel] || activeTrack?.levels?.Beginner,
    [activeTrack, activeLevel]
  );

  const openCoursePage = (slug) => {
    navigateTo('course', '', slug);
  };

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  const openEnquiryModal = (sourceCta = 'Enquire Now', defaultMode = 'Madurai Campus') => {
    setEnquiryModal({ open: true, sourceCta, defaultMode });
  };

  const closeEnquiryModal = () => {
    setEnquiryModal((prev) => ({ ...prev, open: false }));
  };

  const value = {
    tracks,
    courses,
    setCourses,
    projects,
    setProjects,
    projectsHeader,
    setProjectsHeader,
    sectionHeaders,
    setSectionHeaders,
    sectionMeta,
    setSectionMeta,
    outcomes,
    setOutcomes,
    pillars,
    setPillars,
    careers,
    setCareers,
    keyFeatures,
    setKeyFeatures,
    keyFeaturesHeader,
    setKeyFeaturesHeader,
    aiEdge,
    setAiEdge,
    aiEdgeHeader,
    setAiEdgeHeader,
    partners,
    setPartners,
    partnersHeader,
    setPartnersHeader,
    admissionSteps,
    setAdmissionSteps,
    faqs,
    setFaqs,
    contactInfo,
    setContactInfo,
    heroContent,
    setHeroContent,
    currentUser,
    setCurrentUser,
    levels: LEVELS,
    isUsingLiveApi,
    activeTrackSlug,
    setActiveTrackSlug,
    activeLevel,
    setActiveLevel,
    activeTrack,
    activeLevelData,
    activePage,
    navigateTo,
    openCoursePage,
    isSyllabusOpen,
    setIsSyllabusOpen,
    isSearchOpen,
    setIsSearchOpen,
    isDemoModalOpen,
    openDemoModal,
    closeDemoModal,
    enquiryModal,
    openEnquiryModal,
    closeEnquiryModal,
  };

  return <CurriculumContext.Provider value={value}>{children}</CurriculumContext.Provider>;
}

export function useCurriculum() {
  const ctx = useContext(CurriculumContext);
  if (!ctx) {
    throw new Error('useCurriculum must be used within a CurriculumProvider');
  }
  return ctx;
}
