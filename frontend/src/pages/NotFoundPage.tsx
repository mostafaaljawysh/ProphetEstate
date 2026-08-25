import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-[480px] mx-auto text-center py-16 result-card p-8 space-y-6">
      <div className="w-12 h-12 bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-line)] rounded-2xl mx-auto flex items-center justify-center">
        <AlertCircle className="w-6 h-6" />
      </div>
      
      <div className="space-y-2">
        <h1 className="font-heading text-2xl font-bold text-[var(--text)]">404 — Page Not Found</h1>
        <p className="text-sm text-[var(--text-dim)]">The requested URL does not exist or has been moved.</p>
      </div>

      <Link
        to="/"
        className="inline-flex items-center space-x-2 px-6 py-3 btn-accent text-sm font-heading"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Valuation</span>
      </Link>
    </div>
  );
};
