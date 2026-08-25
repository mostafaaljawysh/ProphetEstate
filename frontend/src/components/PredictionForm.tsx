import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { predictPrice } from '../api/predictionClient';
import type { PredictionRequest } from '../types/prediction';
import locationsData from '../locations.json';
import { ArrowRight, Loader2, AlertCircle } from 'lucide-react';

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
      newErrors.floor_num = 'Floor must be between -2 and 100.';
    }

    if (formData.bathroom < 1 || formData.bathroom > 20) {
      newErrors.bathroom = 'Bathrooms must be between 1 and 20.';
    }

    if (formData.balcony < 0 || formData.balcony > 20) {
      newErrors.balcony = 'Balconies must be between 0 and 20.';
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
    <div className="form-card overflow-hidden">
      {/* Card Header */}
      <div className="px-6 py-5 flex items-center justify-between">
        <h2 className="font-heading font-semibold text-lg text-[var(--text)] tracking-tight">
          Property Valuation Form
        </h2>
        {/* Model Ready Status Indicator */}
        <div className="flex items-center space-x-2 text-xs text-[var(--text-faint)] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Model ready</span>
        </div>
      </div>

      {apiError && (
        <div className="mx-6 mb-4 p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start space-x-3 text-red-200 text-xs">
          <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
          <p>{apiError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Form Fields arranged in 2-column grid with 1px border lines */}
        <div className="form-grid">
          
          {/* Location */}
          <div className="form-cell">
            <label className="form-label">Location / City</label>
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="form-select"
            >
              {locationsData.map(loc => (
                <option key={loc} value={loc}>
                  {loc.charAt(0).toUpperCase() + loc.slice(1).replace('-', ' ')}
                </option>
              ))}
            </select>
            {errors.location && <p className="text-[11px] text-red-400 mt-1">{errors.location}</p>}
          </div>

          {/* Carpet Area */}
          <div className="form-cell">
            <label className="form-label">Carpet Area (sqft)</label>
            <input
              type="number"
              name="carpet_area_sqft"
              value={formData.carpet_area_sqft || ''}
              onChange={handleChange}
              placeholder="e.g. 1200"
              min="1"
              step="any"
              className="form-input"
            />
            {errors.carpet_area_sqft && <p className="text-[11px] text-red-400 mt-1">{errors.carpet_area_sqft}</p>}
          </div>

          {/* Floor Level */}
          <div className="form-cell">
            <label className="form-label">Floor Level</label>
            <input
              type="number"
              name="floor_num"
              value={formData.floor_num}
              onChange={handleChange}
              min="-2"
              max="100"
              placeholder="0 for Ground"
              className="form-input"
            />
            {errors.floor_num && <p className="text-[11px] text-red-400 mt-1">{errors.floor_num}</p>}
          </div>

          {/* Bathrooms */}
          <div className="form-cell">
            <label className="form-label">Bathrooms</label>
            <input
              type="number"
              name="bathroom"
              value={formData.bathroom}
              onChange={handleChange}
              min="1"
              max="20"
              className="form-input"
            />
            {errors.bathroom && <p className="text-[11px] text-red-400 mt-1">{errors.bathroom}</p>}
          </div>

          {/* Balconies */}
          <div className="form-cell">
            <label className="form-label">Balconies</label>
            <input
              type="number"
              name="balcony"
              value={formData.balcony}
              onChange={handleChange}
              min="0"
              max="20"
              className="form-input"
            />
            {errors.balcony && <p className="text-[11px] text-red-400 mt-1">{errors.balcony}</p>}
          </div>

          {/* Furnishing */}
          <div className="form-cell">
            <label className="form-label">Furnishing</label>
            <select
              name="furnishing"
              value={formData.furnishing}
              onChange={handleChange}
              className="form-select"
            >
              {FURNISHING_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Transaction */}
          <div className="form-cell">
            <label className="form-label">Transaction</label>
            <select
              name="transaction"
              value={formData.transaction}
              onChange={handleChange}
              className="form-select"
            >
              {TRANSACTION_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Ownership */}
          <div className="form-cell">
            <label className="form-label">Ownership</label>
            <select
              name="ownership"
              value={formData.ownership}
              onChange={handleChange}
              className="form-select"
            >
              {OWNERSHIP_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Facing Direction */}
          <div className="form-cell full-width">
            <label className="form-label">Facing Direction</label>
            <select
              name="facing"
              value={formData.facing}
              onChange={handleChange}
              className="form-select"
            >
              {FACING_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Submit Button Section */}
        <div className="p-6 bg-[var(--surface)]">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 btn-accent text-sm flex items-center justify-center space-x-2 font-heading"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Calculating Valuation...</span>
              </>
            ) : (
              <>
                <span>Estimate Property Price</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
