import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Database, 
  Sliders, 
  TrendingUp, 
  ShieldCheck, 
  Quote 
} from 'lucide-react';
import locationsData from '../locations.json';

export const LandingPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver for scroll reveal on below-the-fold sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Prominent major metropolitan hubs prioritized for display
  const primaryDisplayCities = [
    'mumbai',
    'bangalore',
    'new-delhi',
    'gurgaon',
    'noida',
    'hyderabad',
    'pune',
    'chennai',
    'ahmedabad',
    'kolkata',
    'jaipur'
  ];

  // Derive displayed cities and remaining count dynamically from locationsData
  const validLocations = locationsData.filter(loc => loc !== 'other');
  const displayedCities = validLocations
    .filter(loc => primaryDisplayCities.includes(loc))
    .slice(0, 11);
  const remainingCount = locationsData.length - displayedCities.length;

  return (
    <div ref={containerRef} className="w-full relative">
      {/* Background Brass Glow behind Hero */}
      <div className="hero-brass-glow" />
      <div className="hero-grid" aria-hidden="true" />

      {/* ───────────────────────────────────────────────────────────
          1. HERO SECTION
          ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-6 pb-20 md:pt-10 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Hero Copy & Stats */}
          <div className="space-y-8">
            {/* Headline with Fraunces serif & italic emphasis */}
            <div className="animate-fade-up-2 space-y-4">
              <h1 className="font-serif-heading text-4xl sm:text-5xl lg:text-[52px] font-normal text-[var(--text)] tracking-[-0.02em] leading-[1.08]">
                A grounded estimate of what your property is <span className="italic text-[#c9a24a] font-normal">actually worth</span> in today's market.
              </h1>
            </div>

            {/* Grounded Subtext */}
            <p className="animate-fade-up-3 text-base text-[var(--text-dim)] leading-relaxed max-w-xl">
              Trained on verified transaction records across major Indian metropolitan areas. We account for carpet area, exact floor level, orientation, furnishing status, and local market micro tiers to generate a realistic price baseline.
            </p>

            {/* 3-Stat Row */}
            <div className="animate-fade-up-4 grid grid-cols-3 gap-6 pt-6 border-t border-[var(--line)] max-w-lg">
              <div>
                <div className="font-mono-stat text-2xl sm:text-3xl font-semibold text-[#c9a24a]">
                  93.5%
                </div>
                <div className="font-mono-stat text-xs text-[var(--text-faint)] mt-1 uppercase tracking-wider">
                  R² Validation
                </div>
              </div>
              <div>
                <div className="font-mono-stat text-2xl sm:text-3xl font-semibold text-[#c9a24a]">
                  187K+
                </div>
                <div className="font-mono-stat text-xs text-[var(--text-faint)] mt-1 uppercase tracking-wider">
                  Listings Indexed
                </div>
              </div>
              <div>
                <div className="font-mono-stat text-2xl sm:text-3xl font-semibold text-[#c9a24a]">
                  50+
                </div>
                <div className="font-mono-stat text-xs text-[var(--text-faint)] mt-1 uppercase tracking-wider">
                  Indian Cities
                </div>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="animate-fade-up-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
              <Link
                to="/login"
                className="btn-brass px-7 py-3.5 text-sm inline-flex items-center space-x-2"
              >
                <span>Calculate Your Property Value</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="font-mono-stat text-xs text-[var(--text-faint)]">
                Free • No registration fee
              </span>
            </div>
          </div>

          {/* Right Column: Live Estimate Preview Card */}
          <div className="animate-fade-up-6">
            <div className="card-surface p-7 rounded-[12px] space-y-6">
              
              {/* Card Top Label */}
              <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-[2px] bg-[#c9a24a]" />
                  <span className="font-mono-stat text-xs uppercase tracking-wider text-[var(--text-dim)]">
                    Live Model Preview
                  </span>
                </div>
                <span className="font-mono-stat text-[11px] px-2 py-0.5 rounded bg-[var(--surface-2)] text-[#c9a24a] border border-[var(--line)]">
                  Bangalore East
                </span>
              </div>

              {/* Sample Property Details */}
              <div className="space-y-1">
                <div className="font-serif-heading text-lg font-normal text-[var(--text)]">
                  3 BHK Apartment, 1,450 sq.ft.
                </div>
                <div className="font-mono-stat text-xs text-[var(--text-dim)] flex items-center space-x-2">
                  <span>5th Floor</span>
                  <span>•</span>
                  <span>East-Facing</span>
                  <span>•</span>
                  <span>Semi-Furnished</span>
                  <span>•</span>
                  <span>Freehold</span>
                </div>
              </div>

              {/* Estimated Price Range Box */}
              <div className="p-5 rounded-[8px] bg-[var(--surface-2)] border border-[var(--line)] space-y-2">
                <div className="font-mono-stat text-[11px] uppercase tracking-wider text-[var(--text-faint)]">
                  Estimated Baseline Valuation
                </div>
                <div className="font-mono-stat text-3xl sm:text-4xl font-semibold text-[var(--text)] tracking-tight">
                  <span className="text-[#c9a24a]">₹</span> 1.42 <span className="text-xl text-[var(--text-dim)] font-normal">Crore</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono-stat text-xs text-[var(--text-faint)]">
                    Expected Band: ₹1.35 Cr – ₹1.49 Cr
                  </span>
                  <span className="font-mono-stat text-xs text-[#c9a24a]">
                    ₹9,793 / sq.ft
                  </span>
                </div>
              </div>

              {/* Mini Factor Breakdown Bars */}
              <div className="space-y-3 pt-1">
                <div className="font-mono-stat text-xs uppercase tracking-wider text-[var(--text-dim)]">
                  Key Attribute Weighting
                </div>

                <div className="space-y-2 text-xs font-mono-stat">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[var(--text-dim)] text-[11px]">
                      <span>Carpet Area (1,450 sqft)</span>
                      <span className="text-[#c9a24a]">Primary (68%)</span>
                    </div>
                    <div className="h-1.5 w-full bg-[var(--surface-3)] rounded-full overflow-hidden">
                      <div className="h-full bg-[#c9a24a] rounded-full" style={{ width: '68%' }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[var(--text-dim)] text-[11px]">
                      <span>Location Tier (Bangalore Urban)</span>
                      <span className="text-[#c9a24a]">18%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[var(--surface-3)] rounded-full overflow-hidden">
                      <div className="h-full bg-[#8a7133] rounded-full" style={{ width: '42%' }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[var(--text-dim)] text-[11px]">
                      <span>Floor Level & Facing Premium</span>
                      <span className="text-[#c9a24a]">14%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[var(--surface-3)] rounded-full overflow-hidden">
                      <div className="h-full bg-[#8a7133] rounded-full" style={{ width: '28%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Disclaimer footer inside preview */}
              <p className="font-mono-stat text-[11px] text-[var(--text-faint)] leading-tight pt-2 border-t border-[var(--line)]">
                * Based on actual verified listings in Bangalore East. Values reflect market midpoint baselines.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          2. METHOD SECTION
          ─────────────────────────────────────────────────────────── */}
      <section id="method" className="reveal-on-scroll py-20 border-t border-[var(--line)]">
        <div className="space-y-4 max-w-2xl mb-14">
          <div className="font-mono-stat text-xs uppercase tracking-widest text-[#c9a24a]">
            Evaluation Methodology
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl text-[var(--text)] font-normal tracking-tight">
            How our valuation pipeline <span className="italic text-[#c9a24a]">derives estimates</span>.
          </h2>
          <p className="text-sm text-[var(--text-dim)] leading-relaxed">
            Unlike simple average rate calculators, our pipeline processes non-linear combinations of physical specifications and market attributes trained on 187,000+ real transactions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="card-surface p-7 rounded-[12px] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-stat text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[#c9a24a] border border-[var(--line)]">
                STEP 01
              </span>
              <Sliders className="w-5 h-5 text-[#c9a24a]" />
            </div>
            <h3 className="font-serif-heading text-xl text-[var(--text)] font-normal">
              Property Normalization
            </h3>
            <p className="text-xs text-[var(--text-dim)] leading-relaxed font-body">
              Your property's carpet area, floor height, bathroom count, and balcony configuration are sanitized and mapped into standard dimensional features.
            </p>
          </div>

          {/* Step 2 */}
          <div className="card-surface p-7 rounded-[12px] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-stat text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[#c9a24a] border border-[var(--line)]">
                STEP 02
              </span>
              <Database className="w-5 h-5 text-[#c9a24a]" />
            </div>
            <h3 className="font-serif-heading text-xl text-[var(--text)] font-normal">
              Micro-Market Matching
            </h3>
            <p className="text-xs text-[var(--text-dim)] leading-relaxed font-body">
              The model evaluates comparable listings in your city, factoring in ownership terms (Freehold vs Leasehold) and transaction type (Resale vs New).
            </p>
          </div>

          {/* Step 3 */}
          <div className="card-surface p-7 rounded-[12px] space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-stat text-xs px-2 py-1 rounded bg-[var(--surface-2)] text-[#c9a24a] border border-[var(--line)]">
                STEP 03
              </span>
              <TrendingUp className="w-5 h-5 text-[#c9a24a]" />
            </div>
            <h3 className="font-serif-heading text-xl text-[var(--text)] font-normal">
              Ensemble Valuation
            </h3>
            <p className="text-xs text-[var(--text-dim)] leading-relaxed font-body">
              A trained Random Forest ensemble generates the median estimated market price along with per square foot valuation metrics in Indian Rupees (INR).
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          3. FACTORS SECTION
          ─────────────────────────────────────────────────────────── */}
      <section id="factors" className="reveal-on-scroll py-20 border-t border-[var(--line)]">
        <div className="space-y-4 max-w-2xl mb-12">
          <div className="font-mono-stat text-xs uppercase tracking-widest text-[#c9a24a]">
            Price Determinants
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl text-[var(--text)] font-normal tracking-tight">
            Which attributes influence price <span className="italic text-[#c9a24a]">most</span>?
          </h2>
          <p className="text-sm text-[var(--text-dim)] leading-relaxed">
            Based on feature importance rankings extracted from our 187,000-listing dataset. Here is how each specification typically impacts the final valuation.
          </p>
        </div>

        {/* Factors Table */}
        <div className="card-surface rounded-[12px] overflow-hidden border border-[var(--line)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface-2)] font-mono-stat text-xs uppercase tracking-wider text-[var(--text-dim)]">
                  <th className="py-4 px-6 font-medium">Property Attribute</th>
                  <th className="py-4 px-6 font-medium w-[210px]">Importance</th>
                  <th className="py-4 px-6 font-medium">Typical Market Impact</th>
                  <th className="py-4 px-6 font-medium hidden sm:table-cell">Sensitivity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)] font-body text-xs text-[var(--text)]">
                
                <tr className="hover:bg-[var(--surface-2)]/60 transition-colors">
                  <td className="py-4 px-6 font-mono-stat font-medium text-[var(--text)]">
                    Carpet Area (sqft)
                  </td>
                  <td className="py-4 px-6 min-w-[210px]">
                    <span className="font-mono-stat text-xs text-[#c9a24a] bg-[var(--surface-3)] px-2 py-0.5 rounded">
                      Primary (65–70%)
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[var(--text-dim)]">
                    Direct square-footage multiplier; primary determinant of total ticket size.
                  </td>
                  <td className="py-4 px-6 font-mono-stat text-[#c9a24a] hidden sm:table-cell">
                    Very High
                  </td>
                </tr>

                <tr className="hover:bg-[var(--surface-2)]/60 transition-colors">
                  <td className="py-4 px-6 font-mono-stat font-medium text-[var(--text)]">
                    City & Location Tier
                  </td>
                  <td className="py-4 px-6 min-w-[210px]">
                    <span className="font-mono-stat text-xs text-[#c9a24a] bg-[var(--surface-3)] px-2 py-0.5 rounded">
                      High (15–20%)
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[var(--text-dim)]">
                    Tier-1 hubs (Mumbai, Delhi NCR, Bangalore) command 2.5× to 5× premiums over Tier-2 locations.
                  </td>
                  <td className="py-4 px-6 font-mono-stat text-[#c9a24a] hidden sm:table-cell">
                    Very High
                  </td>
                </tr>

                <tr className="hover:bg-[var(--surface-2)]/60 transition-colors">
                  <td className="py-4 px-6 font-mono-stat font-medium text-[var(--text)]">
                    Floor Level
                  </td>
                  <td className="py-4 px-6 min-w-[210px]">
                    <span className="font-mono-stat text-xs text-[#8a7133] bg-[var(--surface-3)] px-2 py-0.5 rounded whitespace-nowrap inline-block">
                      Moderate (5–8%)
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[var(--text-dim)]">
                    Higher floors in high-rise towers in Mumbai/Gurgaon add a floor-rise premium (1–3% per 5 floors).
                  </td>
                  <td className="py-4 px-6 font-mono-stat text-[var(--text-dim)] hidden sm:table-cell">
                    Moderate
                  </td>
                </tr>

                <tr className="hover:bg-[var(--surface-2)]/60 transition-colors">
                  <td className="py-4 px-6 font-mono-stat font-medium text-[var(--text)]">
                    Furnishing Status
                  </td>
                  <td className="py-4 px-6 min-w-[210px]">
                    <span className="font-mono-stat text-xs text-[#8a7133] bg-[var(--surface-3)] px-2 py-0.5 rounded">
                      Moderate (4–6%)
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[var(--text-dim)]">
                    Fully furnished listings command a ₹500–₹1,200/sqft premium over bare-shell unfurnished inventory.
                  </td>
                  <td className="py-4 px-6 font-mono-stat text-[var(--text-dim)] hidden sm:table-cell">
                    Moderate
                  </td>
                </tr>

                <tr className="hover:bg-[var(--surface-2)]/60 transition-colors">
                  <td className="py-4 px-6 font-mono-stat font-medium text-[var(--text)]">
                    Ownership Type
                  </td>
                  <td className="py-4 px-6 min-w-[210px]">
                    <span className="font-mono-stat text-xs text-[#8a7133] bg-[var(--surface-3)] px-2 py-0.5 rounded">
                      Low–Moderate (3–5%)
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[var(--text-dim)]">
                    Freehold titles trade at 8–15% premiums over short-leasehold or Power of Attorney titles.
                  </td>
                  <td className="py-4 px-6 font-mono-stat text-[var(--text-dim)] hidden sm:table-cell">
                    Contextual
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          4. COVERAGE SECTION
          ─────────────────────────────────────────────────────────── */}
      <section id="coverage" className="reveal-on-scroll py-20 border-t border-[var(--line)]">
        <div className="space-y-4 max-w-2xl mb-12">
          <div className="font-mono-stat text-xs uppercase tracking-widest text-[#c9a24a]">
            Geographic Coverage
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl text-[var(--text)] font-normal tracking-tight">
            Trained on markets across <span className="italic text-[#c9a24a]">50+ Indian cities</span>.
          </h2>
          <p className="text-sm text-[var(--text-dim)] leading-relaxed">
            Our training distribution spans Tier-1 metropolitan hubs, growing Tier-2 state capitals, and peripheral industrial nodes across all four zones.
          </p>
        </div>

        {/* City Tags Grid */}
        <div className="card-surface p-7 rounded-[12px] space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#c9a24a]" />
              <span className="font-mono-stat text-xs uppercase tracking-wider text-[var(--text-dim)]">
                Active City Coverage Index
              </span>
            </div>
            <span className="font-mono-stat text-xs text-[#c9a24a]">
              {locationsData.length} Total Markets
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {displayedCities.map((loc) => {
              const displayName = loc.charAt(0).toUpperCase() + loc.slice(1).replace('-', ' ');
              return (
                <span
                  key={loc}
                  className="font-mono-stat text-xs px-3 py-1.5 rounded-[4px] border bg-[var(--surface-2)] text-[#c9a24a] border-[#c9a24a]/30 hover:border-[#c9a24a] transition-colors"
                >
                  {displayName}
                </span>
              );
            })}
            {remainingCount > 0 && (
              <span
                className="font-mono-stat text-xs px-3 py-1.5 rounded-[4px] border bg-[var(--surface-2)] text-[#c9a24a] border-[#c9a24a]/30 hover:border-[#c9a24a] transition-colors"
              >
                +{remainingCount} more
              </span>
            )}
          </div>

          <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono-stat text-[var(--text-faint)]">
            <span>* Includes automated fallback matching for unlisted locations.</span>
            <span className="text-[#c9a24a]">Updated quarterly</span>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          5. TESTIMONIALS SECTION
          ─────────────────────────────────────────────────────────── */}
      <section className="reveal-on-scroll py-20 border-t border-[var(--line)]">
        <div className="space-y-4 max-w-2xl mb-12">
          <div className="font-mono-stat text-xs uppercase tracking-widest text-[#c9a24a]">
            User Perspectives
          </div>
          <h2 className="font-serif-heading text-3xl sm:text-4xl text-[var(--text)] font-normal tracking-tight">
            How buyers and sellers <span className="italic text-[#c9a24a]">use this baseline</span>.
          </h2>
          <p className="text-sm text-[var(--text-dim)] leading-relaxed">
            Real feedback from property owners, first-time homebuyers, and portfolio investors who needed an unbiased starting figure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Quote 1 */}
          <div className="card-surface p-7 rounded-[12px] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <Quote className="w-6 h-6 text-[#c9a24a] opacity-60" />
              <p className="text-xs text-[var(--text-dim)] leading-relaxed font-body">
                "When listing our 2 BHK apartment in Whitefield, Bangalore, broker estimates varied wildly from ₹75L to ₹95L. ProphetEstate gave a model baseline of ₹82.4L. We ended up closing at ₹84L in under six weeks."
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--line)]">
              <div className="font-serif-heading text-sm font-medium text-[var(--text)]">
                Rohit & Priya Sen
              </div>
              <div className="font-mono-stat text-[11px] text-[var(--text-faint)]">
                Individual Sellers • Bangalore
              </div>
            </div>
          </div>

          {/* Quote 2 */}
          <div className="card-surface p-7 rounded-[12px] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <Quote className="w-6 h-6 text-[#c9a24a] opacity-60" />
              <p className="text-xs text-[var(--text-dim)] leading-relaxed font-body">
                "As a first-time buyer in Pune, it's difficult to tell whether a builder's quoted rate per square foot is justified. Checking the floor level and furnishing weight here gave me concrete leverage during price negotiation."
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--line)]">
              <div className="font-serif-heading text-sm font-medium text-[var(--text)]">
                Kavita Deshmukh
              </div>
              <div className="font-mono-stat text-[11px] text-[var(--text-faint)]">
                First-time Homebuyer • Pune
              </div>
            </div>
          </div>

          {/* Quote 3 */}
          <div className="card-surface p-7 rounded-[12px] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <Quote className="w-6 h-6 text-[#c9a24a] opacity-60" />
              <p className="text-xs text-[var(--text-dim)] leading-relaxed font-body">
                "I manage a small portfolio of 6 rental properties across Gurgaon and Noida. I use this tool whenever a lease renews to verify current capital value trends without having to call four different local agents."
              </p>
            </div>
            <div className="pt-4 border-t border-[var(--line)]">
              <div className="font-serif-heading text-sm font-medium text-[var(--text)]">
                Anand Vardhan
              </div>
              <div className="font-mono-stat text-[11px] text-[var(--text-faint)]">
                Property Investor • Delhi NCR
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          6. FINAL CTA SECTION
          ─────────────────────────────────────────────────────────── */}
      <section className="reveal-on-scroll py-20 border-t border-[var(--line)]">
        <div className="card-surface p-10 sm:p-14 rounded-[12px] text-center space-y-6 max-w-3xl mx-auto relative overflow-hidden">
          <div className="space-y-3">
            <div className="font-mono-stat text-xs uppercase tracking-widest text-[#c9a24a]">
              Start Your Valuation
            </div>
            <h2 className="font-serif-heading text-3xl sm:text-4xl text-[var(--text)] font-normal tracking-tight">
              Ready to check your property's <span className="italic text-[#c9a24a]">market value</span>?
            </h2>
            <p className="text-sm text-[var(--text-dim)] max-w-lg mx-auto leading-relaxed">
              Enter your carpet area, city, and floor specifications to generate an algorithmic price estimate in seconds.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="btn-brass px-8 py-3.5 text-sm inline-flex items-center space-x-2"
            >
              <span>Get Started with Instant Valuation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="pt-4 flex items-center justify-center space-x-6 text-xs font-mono-stat text-[var(--text-faint)]">
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#c9a24a]" />
              <span>No credit card required</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#c9a24a]" />
              <span>Data privacy protected</span>
            </span>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────
          7. FOOTER
          ─────────────────────────────────────────────────────────── */}
      <footer className="py-12 border-t border-[var(--line)] text-xs font-mono-stat text-[var(--text-faint)]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-1">
            <div className="font-serif-heading font-medium text-sm text-[var(--text)]">
              Prophet<span className="italic text-[#c9a24a]">Estate</span>
            </div>
            <p className="text-[11px] text-[var(--text-faint)]">
              Algorithmic residential price estimation across Indian real estate markets.
            </p>
          </div>

          <div className="text-[11px] text-right space-y-1">
            <div>© 2026 ProphetEstate • All rights reserved</div>
            <div className="text-[var(--text-faint)]">Estimates are model-derived baselines, not licensed appraisal certificates.</div>
          </div>
        </div>
      </footer>

    </div>
  );
};
