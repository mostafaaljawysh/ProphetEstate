import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import type { PredictionResponse, PredictionRequest } from '../types/prediction';
import { 
  CheckCircle2, 
  ArrowLeft, 
  RefreshCw, 
  Building2, 
  MapPin, 
  Maximize2, 
  Bath, 
  Layers, 
  ShieldCheck, 
  Tag, 
  Compass, 
  Home 
} from 'lucide-react';

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as {
    prediction?: PredictionResponse;
    inputs?: PredictionRequest;
  } | null;

  if (!state || !state.prediction || !state.inputs) {
    return (
      <div className="max-w-md mx-auto text-center py-16 bg-white rounded-2xl shadow-xl border border-slate-100 p-8 space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">No Prediction Found</h2>
        <p className="text-sm text-slate-500">Please fill out the property details on the home page first.</p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go to Valuation Form</span>
        </Link>
      </div>
    );
  }

  const { prediction, inputs } = state;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      {/* Result Card */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* Background decorative glow */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Valuation Generated Successfully</span>
          </div>

          <div className="space-y-2">
            <p className="text-slate-400 text-sm uppercase tracking-wider font-semibold">Estimated Market Price</p>
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-200">
              {prediction.formatted_price_inr}
            </h1>
            <p className="text-slate-300 text-sm">
              ₹{prediction.predicted_price.toLocaleString('en-IN')} (approx. ₹{prediction.price_per_sqft.toLocaleString('en-IN')}/sqft)
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-xl shadow-md transition flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Make Another Prediction</span>
            </button>
            <Link
              to="/"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl border border-white/20 transition flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Property Details Breakdown Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
          <Building2 className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-bold text-slate-800">Submitted Property Attributes</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-500" /> Location
            </span>
            <p className="text-sm font-semibold text-slate-800 capitalize">
              {inputs.location.replace('-', ' ')}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-blue-500" /> Usable Area
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.carpet_area_sqft} sqft
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-500" /> Floor
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.floor_num === 0 ? 'Ground' : inputs.floor_num === -1 ? 'Basement' : `Floor ${inputs.floor_num}`}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Bath className="w-3.5 h-3.5 text-blue-500" /> Bathrooms
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.bathroom}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-blue-500" /> Balconies
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.balcony}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Home className="w-3.5 h-3.5 text-blue-500" /> Furnishing
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.furnishing}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-blue-500" /> Transaction
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.transaction}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-500" /> Ownership
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.ownership}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-blue-500" /> Facing
            </span>
            <p className="text-sm font-semibold text-slate-800">
              {inputs.facing}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
