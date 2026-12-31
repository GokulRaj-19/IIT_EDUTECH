import { useState } from 'react';
import {
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  IndianRupee,
  Lock,
  Minus,
  Plus,
} from 'lucide-react';

const MILESTONES = [
  'Design the screen',
  'Build the REST API',
  'Connect the database',
  'Deploy the live app',
];

const QUIZ_OPTIONS = [
  { label: '200', value: 200 },
  { label: '201', value: 201 },
  { label: '404', value: 404 },
];

const SCHEDULE_BY_DAY = [
  { day: 'Mon', mode: 'Campus Lab', topic: 'Architecture & setup', meta: '10:30 AM · Lab 1', hasDot: true },
  { day: 'Tue', mode: 'Practice', topic: 'Guided feature build', meta: 'Self-paced · LMS', hasDot: false },
  { day: 'Wed', mode: 'Live Online', topic: 'APIs & database', meta: '06:30 PM · Link', hasDot: true },
  { day: 'Thu', mode: 'Review', topic: 'Code & PR feedback', meta: 'Mentor notes', hasDot: false },
  { day: 'Fri', mode: 'Campus Lab', topic: 'Testing & polish', meta: '10:30 AM · Lab 1', hasDot: true },
  { day: 'Sat', mode: 'Live Demo', topic: 'Build walkthrough', meta: '05:00 PM · Link', hasDot: true },
];

const STRIP_FEATURES = [
  { icon: CalendarDays, title: 'Batch schedule', sub: 'Lab or meeting link' },
  { icon: CheckCircle2, title: 'Attendance', sub: 'Tracked every session' },
  { icon: Bell, title: 'Smart alerts', sub: 'Reviews & updates' },
  { icon: IndianRupee, title: 'Fees & receipts', sub: 'Printable anytime' },
];

export default function WhyIITSection() {
  const [focusedPanel, setFocusedPanel] = useState('center');
  const [completedCount, setCompletedCount] = useState(1);
  const allDone = completedCount >= MILESTONES.length;

  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const isCorrect = selectedAnswer === 201;

  const daysPerWeek = 5;
  const [hoursPerDay, setHoursPerDay] = useState(2);

  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const activeSlot = SCHEDULE_BY_DAY[activeDayIdx];

  return (
    <section
      id="why-iit"
      className="scroll-mt-[68px] relative overflow-hidden border-b border-slate-200"
      style={{
        backgroundImage:
          'linear-gradient(155deg, #FAF7F2 0%, #FFF8E1 52%, #FEF2F2 100%)',
      }}
    >
      {/* Subtle Background Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-brand/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-accent/[0.14] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-16 sm:pb-20">
        {/* Top-Left Editorial Intro */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
              Why IIT Academy
            </p>
            <h2 className="mt-1 text-2xl sm:text-4xl font-bold tracking-tight text-[#111111] leading-[1.08]">
              Everything in one{' '}
              <span className="text-brand font-semibold">interactive workspace</span>
            </h2>
          </div>
          <p className="text-xs text-slate-600 max-w-xs md:text-right leading-relaxed">
            Hover or click any panel to bring it forward and test the features students use in every course.
          </p>
        </div>

        {/* Layered Overlapping 3-Window Showcase */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-0 items-center">
          {/* Left Overlapping Window — 01 · Roadmap */}
          <div
            onMouseEnter={() => setFocusedPanel('left')}
            onClick={() => setFocusedPanel('left')}
            className={`lg:col-span-4 lg:-mr-3 lg:mt-4 bg-white rounded-xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
              focusedPanel === 'left'
                ? 'relative z-30 border-accent shadow-[0_24px_55px_rgba(17,17,17,0.16)] lg:-translate-y-2'
                : 'relative z-10 border-slate-200 shadow-[0_14px_34px_rgba(17,17,17,0.08)] opacity-95 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand">
                01 · Roadmap
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {completedCount}/{MILESTONES.length} done
              </span>
            </div>

            <h3 className="mt-3 text-lg font-bold text-[#111111] tracking-tight">
              Build step by step
            </h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Finish each milestone to unlock the next phase.
            </p>

            <div className="mt-4 space-y-2">
              {MILESTONES.map((title, idx) => {
                const done = idx < completedCount;
                const active = idx === completedCount;
                return (
                  <div
                    key={title}
                    className={`rounded-lg px-3 py-2 flex items-center gap-2.5 border text-xs transition-colors ${active
                      ? 'bg-[#FEF2F2] border-brand text-[#111111] font-semibold'
                      : done
                        ? 'bg-[#FFF8E1]/75 border-accent/50 text-[#111111]'
                        : 'bg-surface-tint border-slate-200 text-slate-400'
                      }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${active
                        ? 'bg-brand text-white'
                        : done
                          ? 'bg-accent text-[#111111]'
                          : 'bg-slate-200 text-slate-500'
                        }`}
                    >
                      {done ? (
                        <Check className="w-3 h-3" aria-hidden="true" />
                      ) : active ? (
                        idx + 1
                      ) : (
                        <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                      )}
                    </span>
                    <span className="truncate">{title}</span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFocusedPanel('left');
                setCompletedCount((prev) => (prev >= MILESTONES.length ? 1 : prev + 1));
              }}
              className="mt-4 w-full py-2.5 rounded-lg bg-brand hover:bg-brand-dark text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {allDone ? 'Start over' : 'Complete step'}
            </button>
          </div>

          {/* Center-Front Focal Window — 02 · Live Code + 03 · Quick Check + 4-Item Strip */}
          <div
            onMouseEnter={() => setFocusedPanel('center')}
            onClick={() => setFocusedPanel('center')}
            className={`lg:col-span-4 bg-white rounded-xl border overflow-hidden transition-all duration-300 cursor-pointer ${
              focusedPanel === 'center'
                ? 'relative z-30 border-accent shadow-[0_28px_62px_rgba(17,17,17,0.18)] lg:-translate-y-2'
                : 'relative z-20 border-slate-200 shadow-[0_16px_40px_rgba(17,17,17,0.10)]'
            }`}
          >
            {/* Floating Circular Counter Stamp */}
            <div
              aria-hidden="true"
              className="hidden sm:flex absolute top-3 right-3 w-14 h-14 rounded-full bg-[#111111] border-2 border-accent text-white flex-col items-center justify-center shadow-md z-40"
            >
              <span className="text-base font-extrabold leading-none text-accent">04</span>
              <span className="text-[9px] font-mono uppercase tracking-wider text-white/85 mt-0.5">
                live
              </span>
            </div>

            {/* Warm Ivory Top Feature Band */}
            <div className="bg-[#FAF7F2] px-5 pt-5 pb-4 text-left border-b border-slate-200/80">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand">
                02 · Live Sandbox &amp; Check
              </p>
              <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#111111] tracking-tight pr-14">
                Practice while you learn
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 pr-14">
                Test live code output and check concepts instantly.
              </p>

              {/* Live Code Block + Stepper */}
              <div className="mt-3 rounded-lg bg-[#111827] text-left p-3 font-mono text-[11px] text-slate-100 space-y-1">
                <p>
                  <span className="text-slate-400">const hours = </span>
                  <span className="text-accent font-bold">{hoursPerDay}</span>
                  <span className="text-slate-400">; // × {daysPerWeek} days</span>
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-emerald-300 font-bold">
                    {hoursPerDay * daysPerWeek} hrs / week
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHoursPerDay((prev) => Math.max(1, prev - 1));
                      }}
                      aria-label="Decrease hours"
                      className="w-6 h-6 rounded bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHoursPerDay((prev) => Math.min(8, prev + 1));
                      }}
                      aria-label="Increase hours"
                      className="w-6 h-6 rounded bg-accent hover:bg-accent-dark text-[#111111] flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Check Band */}
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="text-xs font-bold text-[#111111]">
                  Which HTTP code means &ldquo;Created&rdquo;?
                </p>
                {selectedAnswer !== null && (
                  <span
                    className={`font-mono text-[10px] font-bold ${isCorrect ? 'text-emerald-700' : 'text-brand'
                      }`}
                  >
                    {isCorrect ? '100% PASS' : 'RETRY'}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {QUIZ_OPTIONS.map((opt) => {
                  const chosen = selectedAnswer === opt.value;
                  const rightChosen = chosen && opt.value === 201;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAnswer(opt.value);
                      }}
                      className={`py-2 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${rightChosen
                        ? 'bg-accent border-accent text-[#111111]'
                        : chosen
                          ? 'bg-brand border-brand text-white'
                          : 'bg-surface-tint border-slate-200 text-[#111111] hover:border-brand'
                        }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Clean 4-Item Mini Strip inside Center Panel */}
              <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                {STRIP_FEATURES.map(({ icon: Icon, title, sub }) => (
                  <div key={title} className="flex items-start gap-2">
                    <Icon className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="leading-tight">
                      <p className="text-[11px] font-bold text-[#111111]">{title}</p>
                      <p className="text-[10px] text-slate-500">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Overlapping Window — 04 · Weekly Rhythm */}
          <div
            onMouseEnter={() => setFocusedPanel('right')}
            onClick={() => setFocusedPanel('right')}
            className={`lg:col-span-4 lg:-ml-3 lg:mt-4 bg-white rounded-xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
              focusedPanel === 'right'
                ? 'relative z-30 border-accent shadow-[0_24px_55px_rgba(17,17,17,0.16)] lg:-translate-y-2'
                : 'relative z-10 border-slate-200 shadow-[0_14px_34px_rgba(17,17,17,0.08)] opacity-95 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand">
                04 · Timetable
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Mon–Sat</span>
            </div>

            <h3 className="mt-3 text-lg font-bold text-[#111111] tracking-tight">
              Weekly batch rhythm
            </h3>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Pick any day to view the live session.
            </p>

            <div className="mt-4 grid grid-cols-6 gap-1.5">
              {SCHEDULE_BY_DAY.map((slot, idx) => {
                const active = idx === activeDayIdx;
                return (
                  <button
                    key={slot.day}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFocusedPanel('right');
                      setActiveDayIdx(idx);
                    }}
                    className={`py-2 rounded-lg text-[11px] font-bold border flex flex-col items-center gap-1 transition-colors cursor-pointer ${active
                      ? 'bg-brand border-accent text-white'
                      : 'bg-surface-tint border-slate-200 text-slate-700 hover:border-brand'
                      }`}
                  >
                    <span>{slot.day}</span>
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ${slot.hasDot
                        ? active
                          ? 'bg-accent'
                          : 'bg-brand'
                        : 'bg-transparent'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg bg-[#FFF8E1]/65 border border-accent/40 p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent-ink">
                {activeSlot.mode}
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#111111]">{activeSlot.topic}</p>
              <p className="mt-0.5 text-[11px] font-mono text-slate-600">{activeSlot.meta}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
