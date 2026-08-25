import React from 'react';
import { PredictionForm } from '../components/PredictionForm';
import { Sparkles, CheckCircle2, TrendingUp, ShieldAlert } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100/70 border border-blue-200 text-blue-800 text-xs font-semibold rounded-full shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Powered by Scikit-Learn Random Forest Pipeline</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Intelligent House Price Valuation
        </h1>
        <p className="text-base md:text-lg text-slate-600">
          Accurate market valuation across Indian real estate hubs trained on 170,000+ real listings.
        </p>
      </div>

      {/* Form Container */}
      <PredictionForm />

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">Real Market Pricing</h4>
            <p className="text-xs text-slate-500 mt-1">Trained on real property listings spanning 50+ major Indian cities & zones.</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">93.5% R² Accuracy</h4>
            <p className="text-xs text-slate-500 mt-1">Validated on 34,800+ test records with zero data leakage.</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">End-to-End Pipeline</h4>
            <p className="text-xs text-slate-500 mt-1">Direct inference via bundled ColumnTransformer preprocessing pipeline.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
