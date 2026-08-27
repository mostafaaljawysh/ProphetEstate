import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import type { PredictionResponse, PredictionRequest } from '../types/prediction';
import { ArrowLeft, RefreshCw, Download, Share2, Check } from 'lucide-react';

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const state = location.state as {
    prediction?: PredictionResponse;
    inputs?: PredictionRequest;
  } | null;

  if (!state || !state.prediction || !state.inputs) {
    return (
      <div className="max-w-[620px] mx-auto text-center py-16 card-surface p-8 space-y-6 rounded-[12px]">
        <h2 className="font-serif-heading text-2xl font-normal text-[var(--text)]">No Active Prediction Found</h2>
        <p className="text-xs text-[var(--text-dim)] font-body">Please submit the property specifications on the valuation page first.</p>
        <Link
          to="/valuation"
          className="inline-flex items-center space-x-2 px-6 py-3 btn-brass text-xs font-mono-stat transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Valuation Form</span>
        </Link>
      </div>
    );
  }

  const { prediction, inputs } = state;

  // Format city name nicely (real data from inputs)
  const cityName = inputs.location.charAt(0).toUpperCase() + inputs.location.slice(1).replace(/-/g, ' ');

  // price_per_sqft is legitimately derived: predicted_price / carpet_area_sqft
  const pricePerSqft = prediction.price_per_sqft;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'ProphetEstate Valuation',
        text: `Property valuation for ${cityName} (${inputs.carpet_area_sqft} sqft): ${prediction.formatted_price_inr}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(
        `ProphetEstate Valuation: ${prediction.formatted_price_inr} (${inputs.carpet_area_sqft} sqft in ${cityName})`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="max-w-[620px] mx-auto animate-fade-up-1 pt-4 pb-16 space-y-6">

      {/* ───────────────────────────────────────────────────────────
          MAIN RESULT CARD
          ─────────────────────────────────────────────────────────── */}
      <div className="card-surface p-8 sm:p-10 space-y-7 rounded-[12px]">

        {/* Top Header */}
        <div className="flex items-center pb-4 border-b border-[var(--line)]">
          <div className="flex items-center space-x-2">
            <span className="live-pulse-dot" />
            <span className="font-mono-stat text-xs uppercase tracking-wider text-[#c9a24a]">
              Valuation Computed
            </span>
          </div>
        </div>

        {/* Big Price Display */}
        <div className="text-center space-y-2 py-1">
          <div className="font-mono-stat text-xs uppercase tracking-widest text-[var(--text-faint)]">
            Projected Market Baseline
          </div>

          <div className="font-mono-stat text-[46px] sm:text-[54px] font-semibold text-[var(--text)] tracking-tight leading-none">
            <span className="text-[#c9a24a]">₹</span> {prediction.formatted_price_inr.replace('₹', '').trim()}
          </div>

          <div className="pt-2 flex items-center justify-center space-x-3 font-mono-stat text-xs text-[var(--text-dim)]">
            <span>Exact: ₹{prediction.predicted_price.toLocaleString('en-IN')}</span>
            <span>•</span>
            <span className="text-[#c9a24a]">₹{pricePerSqft.toLocaleString('en-IN')}/sqft</span>
          </div>
        </div>

        {/* Property Specifications Summary Grid */}
        <div className="border border-[var(--line)] rounded-[8px] overflow-hidden bg-[var(--line)] grid grid-cols-2 sm:grid-cols-3 gap-[1px]">

          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="font-mono-stat text-[10px] uppercase tracking-wider text-[#c9a24a]">Location</div>
            <div className="font-mono-stat text-xs text-[var(--text)] mt-1 capitalize truncate font-medium">
              {inputs.location.replace(/-/g, ' ')}
            </div>
          </div>

          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="font-mono-stat text-[10px] uppercase tracking-wider text-[#c9a24a]">Carpet Area</div>
            <div className="font-mono-stat text-xs text-[var(--text)] mt-1 font-medium">
              {inputs.carpet_area_sqft} sqft
            </div>
          </div>

          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="font-mono-stat text-[10px] uppercase tracking-wider text-[#c9a24a]">Floor</div>
            <div className="font-mono-stat text-xs text-[var(--text)] mt-1 font-medium">
              {inputs.floor_num === 0 ? 'Ground' : inputs.floor_num === -1 ? 'Basement' : `Floor ${inputs.floor_num}`}
            </div>
          </div>

          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="font-mono-stat text-[10px] uppercase tracking-wider text-[#c9a24a]">Bathrooms</div>
            <div className="font-mono-stat text-xs text-[var(--text)] mt-1 font-medium">
              {inputs.bathroom} Baths
            </div>
          </div>

          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="font-mono-stat text-[10px] uppercase tracking-wider text-[#c9a24a]">Furnishing</div>
            <div className="font-mono-stat text-xs text-[var(--text)] mt-1 truncate font-medium">
              {inputs.furnishing}
            </div>
          </div>

          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="font-mono-stat text-[10px] uppercase tracking-wider text-[#c9a24a]">Facing</div>
            <div className="font-mono-stat text-xs text-[var(--text)] mt-1 truncate font-medium">
              {inputs.facing}
            </div>
          </div>

        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={() => navigate('/valuation')}
            className="w-full py-3.5 px-6 btn-brass text-xs flex items-center justify-center space-x-2 font-mono-stat"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Compute Another Valuation</span>
          </button>
        </div>

      </div>

      {/* ───────────────────────────────────────────────────────────
          HOW THE VALUATION WORKS
          ─────────────────────────────────────────────────────────── */}
      <div className="card-surface p-7 sm:p-8 space-y-5 rounded-[12px]">
        <div className="flex items-center space-x-2 pb-3 border-b border-[var(--line)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c9a24a]" />
          <h3 className="font-mono-stat text-xs uppercase tracking-widest text-[#c9a24a]">
            How the Valuation Works
          </h3>
        </div>

        <div className="space-y-3 font-body text-[11px] text-[var(--text-faint)] leading-relaxed">
          {[
            { label: 'Inputs used', value: `Carpet area · Location (${cityName}) · Floor · Bathrooms · Balconies · Furnishing · Transaction · Ownership · Facing` },
            { label: 'Preprocessing', value: 'Median imputation for missing numerics, one-hot encoding for categoricals, standard scaling — all encapsulated inside the pipeline.' },
            { label: 'Price per sqft', value: `₹${pricePerSqft.toLocaleString('en-IN')} — derived directly from the model's predicted total ÷ your stated carpet area.` },
          ].map((row) => (
            <div key={row.label} className="flex gap-3 items-start">
              <span className="flex-shrink-0 font-mono-stat text-[10px] uppercase tracking-wider text-[#c9a24a] pt-0.5 w-28">{row.label}</span>
              <span className="text-[var(--text-dim)]">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────
          SECONDARY ACTION BUTTONS
          ─────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-3.5 pt-2">
        <button
          type="button"
          onClick={handleDownload}
          className="py-3 px-4 btn-outline-brass text-xs font-mono-stat flex items-center justify-center space-x-2"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download report</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="py-3 px-4 btn-outline-brass text-xs font-mono-stat flex items-center justify-center space-x-2"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Link copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share valuation</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};
