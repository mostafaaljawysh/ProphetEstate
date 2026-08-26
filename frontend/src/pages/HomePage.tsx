import React from 'react';
import { PredictionForm } from '../components/PredictionForm';

export const HomePage: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-14 items-start">
      {/* Left Column: Hero Content & Metrics */}
      <div className="space-y-8 lg:sticky lg:top-28">
        {/* Big Headline */}
        <div className="space-y-4">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-[48px] font-semibold text-[var(--text)] tracking-[-0.02em] leading-[1.06]">
            Intelligent House Price <span className="text-[var(--accent)]">Valuation</span>
          </h1>
          <p className="text-base text-[var(--text-dim)] leading-relaxed max-w-lg">
            Trained on 187,000+ real property listings from across India. Enter your property's details and get a market price estimate in seconds.
          </p>
        </div>

        {/* Row of 3 Stat Metrics */}
        <div id="metrics" className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--line)] max-w-lg">
          <div>
            <div className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)]">
              93.5%
            </div>
            <div className="text-xs text-[var(--text-faint)] mt-1 font-medium">
              R² Accuracy
            </div>
          </div>

          <div>
            <div className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)]">
              187K+
            </div>
            <div className="text-xs text-[var(--text-faint)] mt-1 font-medium">
              Real Listings
            </div>
          </div>

          <div>
            <div className="font-heading text-2xl sm:text-3xl font-bold text-[var(--text)]">
              50+
            </div>
            <div className="text-xs text-[var(--text-faint)] mt-1 font-medium">
              Indian Cities
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: The Valuation Form Card */}
      <div className="w-full">
        <PredictionForm />
      </div>
    </div>
  );
};
