import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { predictPrice } from '../api/predictionClient';
import type { PredictionRequest } from '../types/prediction';
import locationsData from '../locations.json';
import { 
  Building2, 
  MapPin, 
  Maximize2, 
  Layers, 
  Bath, 
  Compass, 
  Home, 
  ShieldCheck, 
  Tag, 
  AlertCircle, 
  Loader2, 
  Sparkles 
} from 'lucide-react';

const FURNISHING_OPTIONS = ['Semi-Furnished', 'Unfurnished', 'Furnished'];
const TRANSACTION_OPTIONS = ['Resale', 'New Property', 'Other'];
const OWNERSHIP_OPTIONS = ['Freehold', 'Leasehold', 'Co-operative Society', 'Power Of Attorney'];
const FACING_OPTIONS = ['East', 'North', 'North - East', 'West', 'South', 'North - West', 'South - East', 'South -West'];

export const PredictionForm: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<PredictionRequest>({
    location: locationsData[0] || 'bangalore',
    carpet_area_sqft: 1200,
    floor_num: 3,
    bathroom: 2,
    balcony: 1,
    furnishing: 'Semi-Furnished',
    transaction: 'Resale',
    ownership: 'Freehold',
    facing: 'East'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.location || formData.location.trim() === '') {
      newErrors.location = 'Please select a valid property location.';
    }

    if (!formData.carpet_area_sqft || formData.carpet_area_sqft <= 0) {
      newErrors.carpet_area_sqft = 'Carpet area must be greater than 0 sqft.';
    } else if (formData.carpet_area_sqft > 50000) {
      newErrors.carpet_area_sqft = 'Carpet area cannot exceed 50,000 sqft.';
    }

    if (formData.floor_num < -2 || formData.floor_num > 100) {
      newErrors.floor_num = 'Floor number must be between -2 (basement) and 100.';
    }

    if (formData.bathroom < 1 || formData.bathroom > 20) {
      newErrors.bathroom = 'Number of bathrooms must be between 1 and 20.';
    }

    if (formData.balcony < 0 || formData.balcony > 20) {
      newErrors.balcony = 'Number of balconies must be between 0 and 20.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
    
    // Clear inline error when typing
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (apiError) setApiError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setApiError(null);

    try {
      const result = await predictPrice(formData);
      navigate('/result', {
        state: {
          prediction: result,
          inputs: formData
        }
      });
    } catch (err: any) {
      setApiError(err.message || 'An error occurred while calculating the house valuation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-10 max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-100">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
          <Building2 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Property Valuation Form</h2>
          <p className="text-sm text-slate-500">Provide property specifications to generate ML-driven market price estimates.</p>
        </div>
      </div>

      {apiError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start space-x-3 text-red-700 animate-fadeIn">
          <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-sm">Prediction Request Failed</h4>
            <p className="text-sm mt-0.5">{apiError}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Location Dropdown */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" /> Location / City
            </label>
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.location ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
              } bg-slate-50 focus:bg-white text-slate-800 transition outline-none`}
            >
              {locationsData.map(loc => (
                <option key={loc} value={loc}>
                  {loc.charAt(0).toUpperCase() + loc.slice(1).replace('-', ' ')}
                </option>
              ))}
            </select>
            {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
          </div>

          {/* Carpet Area */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Maximize2 className="w-4 h-4 text-blue-500" /> Carpet / Usable Area (sqft)
            </label>
            <input
              type="number"
              name="carpet_area_sqft"
              value={formData.carpet_area_sqft || ''}
              onChange={handleChange}
              placeholder="e.g. 1200"
              min="1"
              step="any"
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.carpet_area_sqft ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
              } bg-slate-50 focus:bg-white text-slate-800 transition outline-none`}
            />
            {errors.carpet_area_sqft && <p className="text-xs text-red-500 mt-1">{errors.carpet_area_sqft}</p>}
          </div>

          {/* Floor Number */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-500" /> Floor Level (0 = Ground, -1 = Basement)
            </label>
            <input
              type="number"
              name="floor_num"
              value={formData.floor_num}
              onChange={handleChange}
              min="-2"
              max="100"
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.floor_num ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
              } bg-slate-50 focus:bg-white text-slate-800 transition outline-none`}
            />
            {errors.floor_num && <p className="text-xs text-red-500 mt-1">{errors.floor_num}</p>}
          </div>

          {/* Bathrooms */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Bath className="w-4 h-4 text-blue-500" /> Bathrooms
            </label>
            <input
              type="number"
              name="bathroom"
              value={formData.bathroom}
              onChange={handleChange}
              min="1"
              max="20"
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.bathroom ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
              } bg-slate-50 focus:bg-white text-slate-800 transition outline-none`}
            />
            {errors.bathroom && <p className="text-xs text-red-500 mt-1">{errors.bathroom}</p>}
          </div>

          {/* Balconies */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Home className="w-4 h-4 text-blue-500" /> Balconies
            </label>
            <input
              type="number"
              name="balcony"
              value={formData.balcony}
              onChange={handleChange}
              min="0"
              max="20"
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.balcony ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
              } bg-slate-50 focus:bg-white text-slate-800 transition outline-none`}
            />
            {errors.balcony && <p className="text-xs text-red-500 mt-1">{errors.balcony}</p>}
          </div>

          {/* Furnishing Status */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Home className="w-4 h-4 text-blue-500" /> Furnishing Status
            </label>
            <select
              name="furnishing"
              value={formData.furnishing}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 transition outline-none focus:border-blue-500"
            >
              {FURNISHING_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Transaction Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Tag className="w-4 h-4 text-blue-500" /> Transaction Type
            </label>
            <select
              name="transaction"
              value={formData.transaction}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 transition outline-none focus:border-blue-500"
            >
              {TRANSACTION_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Ownership Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-500" /> Ownership
            </label>
            <select
              name="ownership"
              value={formData.ownership}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 transition outline-none focus:border-blue-500"
            >
              {OWNERSHIP_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Facing Direction */}
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-500" /> Property Facing Direction
            </label>
            <select
              name="facing"
              value={formData.facing}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 transition outline-none focus:border-blue-500"
            >
              {FACING_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating Machine Learning Valuation...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Estimate Property Price</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
