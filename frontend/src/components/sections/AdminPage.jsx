import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LogOut,
} from 'lucide-react';
import {
  adminLogin,
  adminLogout,
  fetchAdminMe,
} from '../../api/client';
import { useCurriculum } from '../../context/CurriculumContext';
import AdminDashboard from './AdminDashboard';

const DEMO_ACCOUNTS = {
  'admin@gmail.com': { password: 'demo@123', role: 'admin' },
  'student@gmail.com': { password: 'demo@123', role: 'student' },
};

export default function AdminPage() {
  const { currentUser: admin, setCurrentUser: setAdmin, navigateTo } = useCurriculum();

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [previewMode, setPreviewMode] = useState(false);

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAdminMe()
      .then((res) => {
        if (!active) return;
        setAdmin(res.admin);
        setPreviewMode(false);
      })
      .catch(() => {
        if (!active) return;
        // Keep local demo session if present when backend DB is offline
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });
    return () => {
      active = false;
    };
  }, [setAdmin]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!email.trim() || !password) {
      setLoginError('Enter both email and password.');
      return;
    }

    setLoggingIn(true);
    try {
      const res = await adminLogin(email.trim(), password);
      setAdmin(res.admin);
      setPreviewMode(false);
      setPassword('');
    } catch (err) {
      const normalizedEmail = email.trim().toLowerCase();
      const demoAccount = DEMO_ACCOUNTS[normalizedEmail];

      // Allow local demo login when database is not connected yet (503 / offline)
      if (!err.status || err.status === 503) {
        if (demoAccount && demoAccount.password === password) {
          setPreviewMode(true);
          setAdmin({ email: normalizedEmail, role: demoAccount.role });
          setPassword('');
          return;
        }
        setLoginError('Invalid email or password.');
      } else {
        setLoginError(err.message || 'Invalid email or password.');
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (!previewMode) {
      await adminLogout().catch(() => {});
    }
    setAdmin(null);
    setPreviewMode(false);
  };

  if (checkingAuth) {
    return (
      <section className="min-h-[calc(100vh-116px)] bg-surface-tint flex items-center justify-center px-4">
        <p className="text-sm text-slate-500">Checking session…</p>
      </section>
    );
  }

  if (!admin) {
    return (
      <section className="min-h-[calc(100vh-116px)] bg-surface-tint px-4 py-16 flex items-center justify-center">
        <div className="w-full max-w-[420px] bg-white border border-slate-200 border-t-2 border-t-brand p-8 sm:p-10 shadow-sm">
          {/* Minimal Brand Header */}
          <div className="flex items-center gap-2.5 mb-7">
            <svg
              width="28"
              height="28"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                stroke="#111111"
                strokeWidth="2.2"
                fill="#FEF2F2"
              />
              <path
                d="M18 3V18M18 18L31 10.5M18 18L5 10.5M18 18V33"
                stroke="#D32F2F"
                strokeWidth="1.5"
              />
              <circle cx="18" cy="18" r="3" fill="#D32F2F" />
            </svg>
            <div className="leading-tight">
              <div className="text-xs font-extrabold tracking-wider text-[#111111] uppercase">
                IIT Academy
              </div>
              <div className="font-mono text-[9px] tracking-widest text-brand uppercase">
                Inovate Solution Tech
              </div>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-[#111111] tracking-tight">
            Sign in
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Use your IIT Academy email to continue.
          </p>

          <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
            {loginError && (
              <div
                role="alert"
                className="px-3.5 py-2.5 bg-red-50 border border-red-200 text-xs text-brand"
              >
                {loginError}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (loginError) setLoginError('');
                }}
                placeholder="name@company.com"
                className="w-full h-11 px-3.5 border border-slate-300 text-sm text-[#111111] bg-white focus:outline-none focus:border-[#111111] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (loginError) setLoginError('');
                  }}
                  placeholder="Enter password"
                  className="w-full h-11 pl-3.5 pr-11 border border-slate-300 text-sm text-[#111111] bg-white focus:outline-none focus:border-[#111111] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-0 top-0 bottom-0 w-11 inline-flex items-center justify-center text-slate-400 hover:text-[#111111] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="mt-2 w-full h-11 bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {loggingIn ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-1.5 font-medium hover:text-[#111111] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to home</span>
            </button>
            <span>Need help?</span>
          </div>
        </div>
      </section>
    );
  }

  if (admin.role === 'student') {
    return (
      <section className="min-h-[calc(100vh-116px)] bg-surface-tint py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-brand">
                Student Portal
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                Welcome back
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Signed in as <span className="font-semibold text-slate-700">{admin.email}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-300 bg-white hover:border-brand hover:text-brand text-xs font-semibold text-slate-700 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Full Stack with Python', category: 'Full Stack Development', progress: 65, nextTask: 'REST API Authentication Lab' },
              { title: 'Database Management', category: 'Database Management', progress: 40, nextTask: 'Joins & Indexing Assignment' },
            ].map((course) => (
              <div key={course.title} className="bg-white border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">{course.category}</p>
                  <h2 className="mt-1.5 text-lg font-bold text-[#111111]">{course.title}</h2>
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
                    <div className="h-full bg-brand" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <AdminDashboard
      admin={admin}
      onLogout={handleLogout}
      onBackHome={() => navigateTo('home')}
    />
  );
}
