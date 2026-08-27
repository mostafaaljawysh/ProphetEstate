import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { HomePage } from './pages/HomePage';
import { ResultPage } from './pages/ResultPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LogOut } from 'lucide-react';

// ── Nav with scroll detection that gains a bottom border on scroll ───────────
const NavBar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    setDropdownOpen(false);
    navigate('/', { replace: true });
    logout();
  };

  // Sticky header scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside or Esc key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  const initial = user?.email ? user.email.charAt(0).toUpperCase() : 'U';
  const isLanding = location.pathname === '/';

  return (
    <header
      className={`w-full sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#10151b]/95 backdrop-blur-md border-b border-[#2a3440]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1140px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Logo Mark & Wordmark */}
        <Link to={user ? '/valuation' : '/'} className="flex items-center space-x-3 group">
          <div className="w-[28px] h-[28px] rounded-[4px] bg-[#c9a24a] flex items-center justify-center text-[#10151b] font-mono-stat font-bold text-sm shadow-sm group-hover:bg-[#d6b25a] transition">
            P
          </div>
          <span className="font-serif-heading font-medium text-xl tracking-tight text-[var(--text)]">
            Prophet<span className="italic text-[#c9a24a]">Estate</span>
          </span>
        </Link>

        {/* Center Nav Links (Method / Factors / Coverage) — shown on landing */}
        {isLanding && (
          <nav className="hidden md:flex items-center space-x-8 font-mono-stat text-xs tracking-wider uppercase text-[var(--text-dim)]">
            <a
              href="#method"
              className="hover:text-[#c9a24a] transition-colors"
            >
              Method
            </a>
            <a
              href="#factors"
              className="hover:text-[#c9a24a] transition-colors"
            >
              Factors
            </a>
            <a
              href="#coverage"
              className="hover:text-[#c9a24a] transition-colors"
            >
              Coverage
            </a>
          </nav>
        )}

        {/* Auth area */}
        {user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-label="Account menu"
              aria-expanded={dropdownOpen}
              className="h-9 px-3 rounded-[6px] flex items-center space-x-2 bg-[var(--surface-2)] border border-[var(--line)] text-[var(--text)] hover:border-[#c9a24a] transition-all focus:outline-none"
            >
              <div className="w-5 h-5 rounded-[3px] bg-[#c9a24a] flex items-center justify-center text-[#10151b] font-mono-stat font-bold text-xs">
                {initial}
              </div>
              <span className="font-mono-stat text-xs text-[var(--text-dim)] max-w-[120px] truncate hidden sm:inline">
                {user.email.split('@')[0]}
              </span>
            </button>

            {/* Dropdown Card */}
            {dropdownOpen && (
              <div
                className="absolute right-0 mt-2.5 w-64 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] shadow-2xl py-2 z-50 origin-top-right"
              >
                <div className="px-4 py-3 flex items-center space-x-3 border-b border-[var(--line)]">
                  <div className="w-7 h-7 rounded-[4px] bg-[#c9a24a] flex items-center justify-center text-[#10151b] font-mono-stat font-bold text-xs flex-shrink-0">
                    {initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-stat text-[10px] uppercase tracking-wider text-[var(--text-faint)]">
                      Signed in as
                    </p>
                    <p className="font-mono-stat text-xs font-medium text-[var(--text)] truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="p-1.5 pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2.5 px-3 py-2 font-mono-stat text-xs rounded text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-left"
                  >
                    <LogOut className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Log out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="btn-outline-brass px-4 py-1.5 text-xs font-mono-stat"
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
};

// ── Root redirect: / → landing if logged out, /valuation if logged in ─────────
const RootRedirect: React.FC = () => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return user ? <Navigate to="/valuation" replace /> : <LandingPage />;
};

// ── Auth-only redirect: send logged-in users away from /login, /signup ────────
const GuestRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null;
  return user ? <Navigate to="/valuation" replace /> : <>{children}</>;
};

// ── App shell ────────────────────────────────────────────────────────────────
const AppShell: React.FC = () => {
  return (
    <div className="app-shell min-h-screen flex flex-col selection:bg-[#dbeafe] selection:text-[#0f2a4a]">
      <NavBar />

      <main className="flex-1 max-w-[1140px] w-full mx-auto px-6 md:px-10 py-6 md:py-10">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
          <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />

          {/* Protected routes */}
          <Route
            path="/valuation"
            element={<ProtectedRoute><HomePage /></ProtectedRoute>}
          />
          <Route
            path="/result"
            element={<ProtectedRoute><ResultPage /></ProtectedRoute>}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
};

export const App: React.FC = () => (
  <AuthProvider>
    <AppShell />
  </AuthProvider>
);

export default App;
