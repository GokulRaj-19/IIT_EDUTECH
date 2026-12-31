import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Compass,
  CreditCard,
  Send,
  Users,
} from 'lucide-react';

const PROCESS_STEPS = [
  {
    num: 1,
    short: 'Choose your course',
    title: 'Choose your course',
    description:
      'Compare topic, level and fee. Read the full curriculum before you decide.',
    note: 'No account needed',
    icon: Compass,
    bg: 'linear-gradient(125deg, rgba(95, 12, 12, 0.72) 0%, rgba(190, 28, 28, 0.44) 55%, rgba(75, 10, 10, 0.65) 100%)',
    bgImage: '/admin-red-bg.jpg',
    ink: 'light',
  },
  {
    num: 2,
    short: 'Enroll',
    title: 'Enroll',
    description:
      'Free courses open at once. Paid courses open when Razorpay confirms your payment.',
    note: 'Receipt in your dashboard',
    icon: CreditCard,
    bg: 'linear-gradient(125deg, rgba(135, 20, 20, 0.62) 0%, rgba(211, 47, 47, 0.36) 55%, rgba(112, 16, 16, 0.58) 100%)',
    bgImage: '/outcomes-launch.jpg',
    ink: 'light',
  },
  {
    num: 3,
    short: 'Join your batch',
    title: 'Join your batch',
    description:
      'We place you in a batch. Your timetable shows every class, lab and meeting link.',
    note: 'Online, in class or hybrid',
    icon: Users,
    bg: 'linear-gradient(125deg, rgba(245, 180, 0, 0.68) 0%, rgba(255, 214, 102, 0.48) 55%, rgba(217, 155, 0, 0.72) 100%)',
    bgImage: '/outcomes-practice.jpg',
    ink: 'dark',
  },
  {
    num: 4,
    short: 'Study and practise',
    title: 'Study and practise',
    description:
      'Work through each level at your pace. A short quiz checks what stuck.',
    note: '70% passes a quiz',
    icon: BookOpenCheck,
    bg: 'linear-gradient(125deg, rgba(105, 14, 14, 0.70) 0%, rgba(211, 47, 47, 0.42) 55%, rgba(85, 12, 12, 0.66) 100%)',
    bgImage: '/outcomes-crimson-glass.jpg',
    ink: 'light',
  },
  {
    num: 5,
    short: 'Submit your work',
    title: 'Submit your work',
    description:
      'Show what you built. Your instructor approves it or tells you what to improve.',
    note: 'Fix and resend any time',
    icon: Send,
    bg: 'linear-gradient(125deg, rgba(72, 10, 10, 0.72) 0%, rgba(169, 27, 27, 0.42) 55%, rgba(62, 10, 10, 0.68) 100%)',
    bgImage: '/outcomes-verify.jpg',
    ink: 'light',
  },
  {
    num: 6,
    short: 'Earn your certificate',
    title: 'Earn your certificate',
    description:
      'Clear the lessons, the quiz and your required tasks. Then it is yours.',
    note: 'Print it or save as PDF',
    icon: Award,
    bg: 'linear-gradient(125deg, rgba(245, 180, 0, 0.68) 0%, rgba(255, 214, 102, 0.48) 55%, rgba(201, 141, 0, 0.72) 100%)',
    bgImage: '/outcomes-launch.jpg',
    ink: 'dark',
  },
];

export default function AIFluentSection() {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [isInView, activeIdx]);

  const step = PROCESS_STEPS[activeIdx];
  const Icon = step.icon;
  const isLightInk = step.ink === 'light';

  return (
    <section
      ref={sectionRef}
      id="ai-edge"
      className="scroll-mt-[68px] bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-7">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-tight">
            A straightforward learning process
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 md:text-right">
            Six steps, from choosing a course to holding your certificate.
          </p>
        </div>

        {/* Main Interactive Step Banner */}
        <div
          className="relative rounded-3xl overflow-hidden p-6 sm:p-10 transition-all duration-500 shadow-lg"
          style={{
            backgroundImage: `${step.bg}, url('${step.bgImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Upper Stage */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-[240px] sm:min-h-[270px]">
            {/* Left Copy */}
            <div className="md:col-span-7 space-y-3">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center text-base font-extrabold shadow-xs ${
                  isLightInk
                    ? 'bg-white text-[#111111]'
                    : 'bg-[#111111] text-accent'
                }`}
              >
                {step.num}
              </div>

              <h3
                className={`text-2xl sm:text-4xl font-bold tracking-tight leading-tight ${
                  isLightInk ? 'text-white' : 'text-[#111111]'
                }`}
              >
                {step.title}
              </h3>

              <p
                className={`text-sm sm:text-base leading-relaxed max-w-md ${
                  isLightInk ? 'text-white/90' : 'text-[#111111]/85'
                }`}
              >
                {step.description}
              </p>

              <p
                className={`pt-1 font-mono text-xs font-bold uppercase tracking-wider ${
                  isLightInk ? 'text-accent' : 'text-[#7F1D1D]'
                }`}
              >
                {step.note}
              </p>
            </div>

            {/* Right Geometric Hexagon Visual */}
            <div className="md:col-span-5 flex items-center justify-center">
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className={`w-full h-full ${
                    isLightInk ? 'text-white/15' : 'text-[#111111]/10'
                  }`}
                >
                  <polygon
                    points="100,8 184,54 184,146 100,192 16,146 16,54"
                    fill="currentColor"
                  />
                </svg>
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-3 ${
                    isLightInk ? 'text-white' : 'text-[#111111]'
                  }`}
                >
                  <span
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center border ${
                      isLightInk
                        ? 'bg-white/15 border-white/25 backdrop-blur-xs'
                        : 'bg-[#111111]/10 border-[#111111]/15'
                    }`}
                  >
                    <Icon className="w-10 h-10" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-widest ${
                      isLightInk ? 'text-accent' : 'text-[#111111]'
                    }`}
                  >
                    Step 0{step.num} / 06
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 6-Step Interactive Selector Bar */}
          <div
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
            role="tablist"
            aria-label="Learning process steps"
          >
            {PROCESS_STEPS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.num}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative overflow-hidden rounded-xl px-4 py-3 text-left transition-all cursor-pointer border ${
                    active
                      ? 'bg-white border-white text-[#111111] shadow-md'
                      : isLightInk
                      ? 'bg-white/12 hover:bg-white/20 border-white/15 text-white'
                      : 'bg-[#111111]/10 hover:bg-[#111111]/18 border-[#111111]/15 text-[#111111]'
                  }`}
                >
                  <span
                    className={`block font-mono text-[11px] font-bold ${
                      active
                        ? 'text-brand'
                        : isLightInk
                        ? 'text-accent'
                        : 'text-[#7F1D1D]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="mt-0.5 block text-xs font-bold leading-snug">
                    {item.short}
                  </span>
                  {active && (
                    <span
                      key={`bar-${activeIdx}-${isInView}`}
                      aria-hidden="true"
                      className="animate-step-progress absolute bottom-0 left-0 right-0 h-1 bg-brand"
                      style={{
                        animationPlayState: isInView ? 'running' : 'paused',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
