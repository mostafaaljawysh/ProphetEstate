import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ResultPage } from './pages/ResultPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#7C5CFF] selection:text-white">
      {/* Top Navigation */}
      <header className="w-full border-b border-[var(--line)] backdrop-blur-md sticky top-0 z-50 bg-[var(--bg)]/80">
        <div className="max-w-[1080px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          {/* Logo Mark & Wordmark */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-[26px] h-[26px] rounded-[6px] bg-[var(--accent)] flex items-center justify-center text-white font-heading font-bold text-sm shadow-sm group-hover:scale-105 transition">
              P
            </div>
            <span className="font-heading font-semibold text-lg tracking-tight text-[var(--text)]">
              ProphetEstate
            </span>
          </Link>

          {/* Navigation Links & Sign In */}
          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex items-center space-x-6 text-sm text-[var(--text-dim)] font-medium">
              <Link to="/" className="hover:text-[var(--text)] transition">Valuation</Link>
              <a href="#metrics" className="hover:text-[var(--text)] transition">Metrics</a>
              <a href="#how-it-works" className="hover:text-[var(--text)] transition">About Pipeline</a>
            </nav>

            <button
              type="button"
              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[var(--surface-2)] text-[var(--text)] border border-[var(--line-2)] hover:border-[var(--line)] hover:bg-[var(--surface)] transition"
            >
              Sign in
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-[1080px] w-full mx-auto px-6 md:px-10 py-10 md:py-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--line)] py-8 mt-auto text-xs text-[var(--text-faint)]">
        <div className="max-w-[1080px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 ProphetEstate — Machine Learning House Price Intelligence</p>
          <p className="text-[var(--text-faint)]">Powered by Scikit-Learn Pipeline & FastAPI</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
