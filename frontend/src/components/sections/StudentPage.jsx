import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  LogOut,
} from 'lucide-react';
import { useCurriculum } from '../../context/CurriculumContext';

const SAMPLE_STUDENT_COURSES = [
  {
    id: 1,
    title: 'Full Stack with Python',
    category: 'Full Stack Development',
    progress: 65,
    nextTask: 'REST API Authentication Lab',
  },
  {
    id: 2,
    title: 'Database Management',
    category: 'Database Management',
    progress: 40,
    nextTask: 'Joins & Indexing Assignment',
  },
];

const SAMPLE_TASKS = [
  { id: 1, title: 'Submit API Schema Review', status: 'Pending' },
  { id: 2, title: 'Complete SQL Normalization Exercise', status: 'Submitted' },
  { id: 3, title: 'Prepare Sprint Demo Notes', status: 'Upcoming' },
];

export default function StudentPage() {
  const { navigateTo } = useCurriculum();

  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [previewMode, setPreviewMode] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!studentId.trim() || !password) {
      setErrorMsg('Enter your student email/ID and password.');
      return;
    }

    setErrorMsg(
      'Student login will be enabled once your manager connects the student database. Use Preview Student Portal below to review the layout.'
    );
  };

  if (previewMode) {
    return (
      <section className="min-h-[calc(100vh-140px)] bg-surface-tint py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-brand">
                Student Portal
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                Welcome back, Student
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Preview account · <span className="font-semibold text-slate-700">student@iitacademy.local</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPreviewMode(false)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-300 bg-white hover:border-brand hover:text-brand text-xs font-semibold text-slate-700 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>

          {/* Notice */}
          <div className="mt-5 px-4 py-3 bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <strong>Preview Mode:</strong> Showing sample student data until your manager connects the database.
          </div>

          {/* Enrolled Courses */}
          <div className="mt-8">
            <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-brand" aria-hidden="true" />
              <span>Enrolled Courses</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SAMPLE_STUDENT_COURSES.map((course) => (
                <div
                  key={course.id}
                  className="bg-white border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                      {course.category}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-[#111111]">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600">
                      Next task: <span className="font-semibold text-[#111111]">{course.nextTask}</span>
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-500">Progress</span>
                      <span className="font-mono font-semibold text-[#111111]">{course.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100">
                      <div
                        className="h-full bg-brand"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assignments / Tasks */}
          <div className="mt-8">
            <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-brand" aria-hidden="true" />
              <span>Recent Tasks</span>
            </h2>

            <div className="bg-white border border-slate-200 divide-y divide-slate-200">
              {SAMPLE_TASKS.map((task) => (
                <div
                  key={task.id}
                  className="px-5 py-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-[#111111]">{task.title}</span>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 border border-slate-200 bg-surface-tint text-slate-600">
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-140px)] bg-surface-tint py-16 px-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white border border-slate-200 p-8 shadow-sm">
        <div className="flex items-center gap-2 text-brand text-xs font-mono uppercase tracking-widest font-semibold">
          <GraduationCap className="w-4 h-4" aria-hidden="true" />
          <span>Student Portal</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-[#111111] tracking-tight">
          Student Sign In
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Access your enrolled courses, lab tasks, and progress updates.
        </p>

        <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
          {errorMsg && (
            <div
              role="alert"
              className="p-3 bg-red-50 border border-red-200 text-xs text-brand leading-relaxed"
            >
              {errorMsg}
            </div>
          )}

          <div>
            <label htmlFor="student-id" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Student Email or ID
            </label>
            <input
              id="student-id"
              type="text"
              autoComplete="username"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Enter email or student ID"
              className="w-full h-11 px-3.5 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label htmlFor="student-password" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Password
            </label>
            <input
              id="student-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full h-11 px-3.5 border border-slate-300 text-sm focus:outline-none focus:border-[#111111]"
            />
          </div>

          <button
            type="submit"
            className="w-full h-11 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200 space-y-3">
          <button
            type="button"
            onClick={() => setPreviewMode(true)}
            className="w-full h-10 border border-slate-300 hover:border-[#111111] text-xs font-semibold text-[#111111] transition-colors cursor-pointer"
          >
            Preview Student Portal (Sample Data)
          </button>

          <div className="flex items-center justify-between text-xs pt-1">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-brand transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Website</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="font-semibold text-slate-700 hover:text-brand transition-colors cursor-pointer"
            >
              Admin Login →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
