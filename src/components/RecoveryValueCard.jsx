import React from 'react';
import { IndianRupee, Sparkles, TrendingUp, ShieldCheck, Info } from 'lucide-react';
import { calculateRecoveryValue } from '../utils/impactCalculations';

export function RecoveryValueCard({
  kgQuantity = 50,
  wasteType = 'Organic Kitchen Prep Trimmings',
  segregationScore = 92
}) {
  const econ = calculateRecoveryValue(kgQuantity, wasteType, segregationScore);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
              Circular Economy Economics
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
              Estimated Recovery Value Model
            </h3>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
          {econ.creditPercent}% Direct Partner Credit
        </span>
      </div>

      {/* Main Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        
        {/* Total Estimated Value */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
            Total Recovery Value
          </span>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">
            ₹{econ.estimatedValue}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Based on {kgQuantity} kg high-grade organic feedstock
          </p>
        </div>

        {/* Restaurant Credit */}
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300">
          <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wide">
            Restaurant / Provider Credit
          </span>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">
            ₹{econ.restaurantCredit}
          </div>
          <p className="text-[11px] text-emerald-700 mt-0.5">
            Directly credited to monthly sustainability account
          </p>
        </div>

        {/* Platform Service */}
        <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
          <span className="text-[11px] font-bold text-blue-800 uppercase tracking-wide">
            Platform Service Fee
          </span>
          <div className="text-2xl font-extrabold text-blue-700 mt-1">
            ₹{econ.platformFee}
          </div>
          <p className="text-[11px] text-blue-700 mt-0.5">
            Logistics routing & compliance certification
          </p>
        </div>
      </div>

      {/* Transparent Disclaimer */}
      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed font-medium">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <span>{econ.note}</span>
      </div>

    </div>
  );
}
