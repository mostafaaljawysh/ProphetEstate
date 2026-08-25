import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import type { PredictionResponse, PredictionRequest } from '../types/prediction';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as {
    prediction?: PredictionResponse;
    inputs?: PredictionRequest;
  } | null;

  if (!state || !state.prediction || !state.inputs) {
    return (
      <div className="max-w-[600px] mx-auto text-center py-16 result-card p-8 space-y-6">
        <h2 className="font-heading text-2xl font-bold text-[var(--text)]">No Prediction Found</h2>
        <p className="text-sm text-[var(--text-dim)]">Please fill out the property details on the home page first.</p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 btn-accent text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go to Valuation Form</span>
        </Link>
      </div>
    );
  }

  const { prediction, inputs } = state;

  return (
    <div className="max-w-[600px] mx-auto space-y-4 animate-fadeIn">
      {/* Small "Estimate complete" Kicker Pill above the card */}
      <div className="flex justify-center">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-line)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <span className="text-xs font-semibold tracking-wide text-[var(--accent)] uppercase font-heading">
            Estimate Complete
          </span>
        </div>
      </div>

      {/* Result Card */}
      <div className="result-card p-8 sm:p-10 space-y-8">
        
        {/* Big Price Display (Hero Element) */}
        <div className="text-center space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-faint)]">
            Estimated Market Price
          </div>
          
          <div className="font-heading text-[52px] sm:text-[58px] font-bold text-[var(--text)] tracking-tight leading-none">
            <span className="text-[var(--accent)]">₹</span> {prediction.formatted_price_inr.replace('₹', '').trim()}
          </div>
          
          <p className="text-xs sm:text-sm text-[var(--text-faint)] font-medium pt-1">
            Exact: ₹{prediction.predicted_price.toLocaleString('en-IN')} • Approx. ₹{prediction.price_per_sqft.toLocaleString('en-IN')}/sqft
          </p>
        </div>

        {/* Attribute Chips - 3-column Grid of Property Details separated by 1px --line gaps */}
        <div className="border border-[var(--line)] rounded-xl overflow-hidden bg-[var(--line)] grid grid-cols-2 sm:grid-cols-3 gap-[1px]">
          
          {/* Location */}
          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Location
            </div>
            <div className="font-heading text-sm font-semibold text-[var(--text)] mt-0.5 capitalize truncate">
              {inputs.location.replace('-', ' ')}
            </div>
          </div>

          {/* Area */}
          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Carpet Area
            </div>
            <div className="font-heading text-sm font-semibold text-[var(--text)] mt-0.5">
              {inputs.carpet_area_sqft} sqft
            </div>
          </div>

          {/* Floor */}
          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Floor
            </div>
            <div className="font-heading text-sm font-semibold text-[var(--text)] mt-0.5">
              {inputs.floor_num === 0 ? 'Ground' : inputs.floor_num === -1 ? 'Basement' : `Floor ${inputs.floor_num}`}
            </div>
          </div>

          {/* Bathrooms */}
          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Bathrooms
            </div>
            <div className="font-heading text-sm font-semibold text-[var(--text)] mt-0.5">
              {inputs.bathroom}
            </div>
          </div>

          {/* Furnishing */}
          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Furnishing
            </div>
            <div className="font-heading text-sm font-semibold text-[var(--text)] mt-0.5 truncate">
              {inputs.furnishing}
            </div>
          </div>

          {/* Facing */}
          <div className="bg-[var(--surface-2)] p-3.5">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Facing
            </div>
            <div className="font-heading text-sm font-semibold text-[var(--text)] mt-0.5 truncate">
              {inputs.facing}
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate('/')}
            className="flex-1 py-3 px-5 btn-accent text-sm flex items-center justify-center space-x-2 font-heading"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Make Another Prediction</span>
          </button>
          
          <Link
            to="/"
            className="py-3 px-5 rounded-[11px] text-sm font-heading font-medium bg-[var(--surface-2)] text-[var(--text)] border border-[var(--line-2)] hover:bg-[var(--surface)] transition flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
