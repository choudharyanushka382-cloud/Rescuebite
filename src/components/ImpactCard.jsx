import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Award,
  TrendingUp,
  Leaf,
  Droplets,
  DollarSign,
  Share2,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ImpactCard() {
  const {
    currentUser,
    currentTierInfo,
    mealsRedistributed,
    kgWastePrevented,
    kgRecovered,
    environmentalMetrics,
    triggerCelebration
  } = useApp();

  const handleShare = () => {
    triggerCelebration();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`Proud to be a ${currentTierInfo.badge} on RescueBite! We've saved ${mealsRedistributed} meals and prevented ${kgWastePrevented} kg of waste.`);
      alert('Impact Certificate copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 4 Major Impact Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Food Prevented */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition">
          <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-lg mb-3">
            🛑
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
            Food Prevented
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {kgWastePrevented} <span className="text-sm font-semibold text-slate-500">kg</span>
          </div>
          <p className="text-[11px] text-purple-700 font-semibold mt-1">
            +50 pts per kitchen save
          </p>
        </div>

        {/* Food Redistributed */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg mb-3">
            🤝
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
            Food Redistributed
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {mealsRedistributed} <span className="text-sm font-semibold text-slate-500">meals</span>
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1">
            Delivered to verified NGOs
          </p>
        </div>

        {/* Food Recovered */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg mb-3">
            ♻️
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
            Food Recovered
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {kgRecovered} <span className="text-sm font-semibold text-slate-500">kg</span>
          </div>
          <p className="text-[11px] text-amber-700 font-semibold mt-1">
            Compost & Clean Biogas
          </p>
        </div>

        {/* Final Waste */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold text-lg mb-3">
            🗑️
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
            Final Landfill Waste
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            &lt; 20 <span className="text-sm font-semibold text-slate-500">kg</span>
          </div>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1">
            98.2% diversion rate
          </p>
        </div>
      </div>

      {/* RescueBite Impact Score Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-emerald-900 via-slate-900 to-slate-950 text-white shadow-xl relative overflow-hidden">
        
        {/* Background ambient badge glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-black tracking-wider uppercase">
                🌱 RescueBite Impact Score
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Verified Zero-Waste Recognition
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {currentTierInfo.badge}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
              RescueBite rewards <strong>waste prevention (+50 pts)</strong> more than overproduction followed by donation (+30 pts), promoting proactive demand planning.
            </p>

            {/* Score Progress to next tier */}
            <div className="pt-2">
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-emerald-400">{currentUser.impactScore || 780} Points Earned</span>
                <span className="text-slate-400">
                  {currentTierInfo.pointsToNext > 0 ? `${currentTierInfo.pointsToNext} pts to next tier` : 'Maximum Tier'}
                </span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                <div
                  className="h-full bg-linear-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-700"
                  style={{ width: `${currentTierInfo.progressPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Shareable Verified Digital Badge */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 text-center shrink-0 min-w-[240px] space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/30 border border-emerald-400/50 mx-auto flex items-center justify-center text-3xl shadow-lg">
              {currentTierInfo.icon}
            </div>

            <div>
              <h4 className="text-sm font-extrabold text-white">
                {currentUser.name}
              </h4>
              <p className="text-[11px] text-emerald-300 font-bold tracking-wider uppercase mt-0.5">
                Verified Food Waste Reduction Partner
              </p>
            </div>

            <button
              onClick={handleShare}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Impact Certificate</span>
            </button>
          </div>
        </div>
      </div>

      {/* Environmental & Financial Metrics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase text-slate-400">CO2 Emissions Prevented</span>
            <div className="text-xl font-extrabold text-slate-900">
              {environmentalMetrics.co2AvoidedKg} kg CO2e
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase text-slate-400">Water Footprint Preserved</span>
            <div className="text-xl font-extrabold text-slate-900">
              {environmentalMetrics.waterSavedLiters.toLocaleString()} Liters
            </div>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase text-slate-400">Estimated Cost Value Saved</span>
            <div className="text-xl font-extrabold text-slate-900">
              ₹{environmentalMetrics.costSavingsRupees.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
