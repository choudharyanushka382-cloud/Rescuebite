import React, { useState } from 'react';
import { Sparkles, TrendingDown, AlertTriangle, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function PredictionCard() {
  const { navigate } = useApp();
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-emerald-500 via-teal-500 to-emerald-700"></div>

      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
              Demand Forecast
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
              Today's Kitchen Demand Forecast
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>88% Confidence</span>
        </div>
      </div>

      {/* Main Numbers Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
        
        {/* Expected Demand */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
            Expected Demand Today
          </span>
          <div className="text-3xl font-extrabold text-slate-900 mt-1">
            420 <span className="text-sm font-semibold text-slate-500">meals</span>
          </div>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            Based on weekday weather, reservations & past 4 weeks
          </p>
        </div>

        {/* Recommended Prep */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
            Recommended Preparation
          </span>
          <div className="text-3xl font-extrabold text-emerald-700 mt-1">
            400 – 440 <span className="text-sm font-semibold text-emerald-600">meals</span>
          </div>
          <p className="text-xs text-emerald-800 mt-1 font-medium">
            Optimal safety buffer (+5%) to avoid kitchen stockout
          </p>
        </div>
      </div>

      {/* Yesterday Comparison & Warning Insight */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3.5 mb-5">
        <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-amber-900">
            Overproduction Alert Detected
          </h4>
          <p className="text-xs text-amber-800 mt-0.5 leading-relaxed font-medium">
            Yesterday: <strong>500 meals prepared</strong> vs <strong>430 meals sold</strong>. You may be overproducing by approximately <strong>60 meals</strong> today if default prep volume is maintained.
          </p>
        </div>
      </div>

      {/* Detailed Accordion (Optional simple drilldown) */}
      {showDetails && (
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-5 text-xs text-slate-600 space-y-2 animate-in fade-in duration-150">
          <div className="font-bold text-slate-800 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-emerald-600" />
            <span>Forecast Factors Analyzed:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-600 pl-1">
            <li>Rainy overcast afternoon in Indiranagar (-8% dine-in traffic)</li>
            <li>12 verified dinner table bookings confirmed (+24 covers)</li>
            <li>Historical Wednesday average consumption: 418 meals</li>
          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => setShowDetails(prev => !prev)}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1 transition"
        >
          <span>{showDetails ? 'Hide Details' : 'View Forecast Details'}</span>
          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showDetails ? 'rotate-90' : ''}`} />
        </button>

        <button
          onClick={() => navigate('add-surplus')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition hover:scale-[1.02]"
        >
          <span>Adjust Prep / Add Surplus</span>
        </button>
      </div>
    </div>
  );
}
