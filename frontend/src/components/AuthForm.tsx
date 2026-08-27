import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../api/authClient';

interface AuthFormProps {
  mode: 'login' | 'signup';
}

export const AuthForm: React.FC<AuthFormProps> = ({ mode }) => {
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLogin = mode === 'login';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      if (isLogin) {
        await login(email.trim(), password);
      } else {
        await signup(email.trim(), password);
      }
      navigate('/valuation');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center animate-fade-up-1">
      <div className="w-full max-w-[420px] card-surface p-8 sm:p-10 space-y-7 rounded-[12px]">
        {/* Header */}
        <div className="space-y-1.5">
          <div className="font-mono-stat text-[11px] uppercase tracking-widest text-[#c9a24a]">
            {isLogin ? 'Authentication' : 'Registration'}
          </div>
          <h1 className="font-serif-heading text-2xl font-normal text-[var(--text)]">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-xs text-[var(--text-dim)] font-body">
            {isLogin
              ? 'Sign in to access real-time property valuation tools.'
              : 'Enter your credentials to begin generating valuations.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email */}
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block font-mono-stat text-[11px] uppercase tracking-wider text-[var(--text-dim)]"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded-[6px] px-3.5 py-2.5 font-mono-stat text-xs text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none focus:border-[#c9a24a] transition"
              placeholder="name@domain.com"
              disabled={isSubmitting}
            />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block font-mono-stat text-[11px] uppercase tracking-wider text-[var(--text-dim)]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[var(--surface-2)] border border-[var(--line)] rounded-[6px] px-3.5 py-2.5 font-mono-stat text-xs text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none focus:border-[#c9a24a] transition"
              placeholder={isLogin ? '••••••••' : 'At least 6 characters'}
              disabled={isSubmitting}
            />
          </div>

          {/* Error message */}
          {error && (
            <div className="font-mono-stat text-xs text-red-400 bg-red-950/30 border border-red-800/40 rounded-[6px] px-3 py-2">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 btn-brass font-mono-stat text-xs disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full border-2 border-[#10151b]/40 border-t-[#10151b] animate-spin" />
                {isLogin ? 'Authenticating…' : 'Registering…'}
              </span>
            ) : isLogin ? (
              'Sign In →'
            ) : (
              'Create Free Account →'
            )}
          </button>
        </form>

        {/* Toggle link */}
        <p className="text-center font-mono-stat text-xs text-[var(--text-faint)]">
          {isLogin ? "Don't have an account? " : 'Already registered? '}
          <Link
            to={isLogin ? '/signup' : '/login'}
            className="text-[#c9a24a] hover:underline font-medium"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </Link>
        </p>
      </div>
    </div>
  );
};
