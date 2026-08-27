import React from 'react';
import { PredictionForm } from '../components/PredictionForm';
import { BarChart3, Clock3, ShieldCheck, Gauge, ListChecks, ScanLine } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="valuation-page grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start pt-2">
      {/* Left Column: Headline & Technical Overview */}
      <div className="space-y-8 lg:sticky lg:top-28">
        {/* Big Headline in Fraunces serif */}
        <div className="space-y-4">
          <h1 className="font-serif-heading text-4xl sm:text-5xl font-normal text-[var(--text)] tracking-[-0.02em] leading-[1.08]">
            Enter your property specifications for a <span className="italic text-[#c9a24a]">calibrated market baseline</span>.
          </h1>
        </div>

        {/* Technical Overview Copy */}
        <div className="space-y-3 font-body text-xs text-[var(--text-dim)] leading-relaxed">
          <p>
            Provide verifiable parameters including carpet square footage, floor level, orientation, and legal ownership tenure. Our model references 187,000+ historical listings to project current market pricing.
          </p>
          <p className="font-mono-stat text-[11px] text-[var(--text-faint)]">
            * Valuations reflect estimated price in Indian Rupees (INR) and price per sq.ft.
          </p>
        </div>

        {/* Row of 3 Stat Metrics */}
        <div id="metrics" className="grid grid-cols-3 gap-4 pt-6 border-t border-[var(--line)] max-w-lg">
          <div>
            <div className="font-mono-stat text-2xl sm:text-3xl font-semibold text-[#c9a24a]">
              93.5%
            </div>
            <div className="font-mono-stat text-[11px] text-[var(--text-faint)] mt-1 uppercase tracking-wider">
              R² Fit
            </div>
          </div>

          <div>
            <div className="font-mono-stat text-2xl sm:text-3xl font-semibold text-[#c9a24a]">
              187K+
            </div>
            <div className="font-mono-stat text-[11px] text-[var(--text-faint)] mt-1 uppercase tracking-wider">
              Listings
            </div>
          </div>

          <div>
            <div className="font-mono-stat text-2xl sm:text-3xl font-semibold text-[#c9a24a]">
              50+
            </div>
            <div className="font-mono-stat text-[11px] text-[var(--text-faint)] mt-1 uppercase tracking-wider">
              Cities
            </div>
          </div>
        </div>

        {/* Practical reassurance cards keep the page useful without adding visual noise. */}
        <div className="valuation-notes grid sm:grid-cols-2 gap-3.5 pt-1 max-w-xl">
          <div className="valuation-note">
            <div className="valuation-note-icon"><Clock3 className="w-4 h-4" /></div>
            <div>
              <h2>Built for quick decisions</h2>
              <p>A complete estimate takes less than a minute once you have the property details.</p>
            </div>
          </div>
          <div className="valuation-note">
            <div className="valuation-note-icon"><BarChart3 className="w-4 h-4" /></div>
            <div>
              <h2>More than one number</h2>
              <p>See the estimated value and an easy-to-read price per square foot.</p>
            </div>
          </div>
          <div className="valuation-note sm:col-span-2">
            <div className="valuation-note-icon"><ShieldCheck className="w-4 h-4" /></div>
            <div>
              <h2>Your details stay private</h2>
              <p>We use the information only to create this valuation. It is not shared with brokers or third parties.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: The Valuation Form Card */}
      <div className="w-full space-y-4">
        <PredictionForm />

        <section className="report-preview" aria-label="What your valuation includes">
          <div className="report-preview-heading">
            <div>
              <span>After you calculate</span>
              <h2>Your valuation, explained clearly.</h2>
            </div>
            <ScanLine className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="report-preview-grid">
            <div>
              <Gauge className="w-4 h-4" />
              <strong>Market baseline</strong>
              <p>A price estimate tailored to your property details.</p>
            </div>
            <div>
              <BarChart3 className="w-4 h-4" />
              <strong>Price context</strong>
              <p>See the rate per sq.ft. and city comparison.</p>
            </div>
            <div>
              <ListChecks className="w-4 h-4" />
              <strong>Comparable homes</strong>
              <p>Review similar listings in the same market.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
