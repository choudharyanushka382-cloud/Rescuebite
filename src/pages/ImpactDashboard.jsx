import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ImpactCard } from '../components/ImpactCard';
import {
  BarChart3,
  Calendar,
  TrendingUp,
  Award,
  ShieldCheck,
  Download,
  Share2,
  CheckCircle2,
  FileSpreadsheet,
  ArrowRight
} from 'lucide-react';

export function ImpactDashboard() {
  const {
    currentUser,
    history,
    navigate,
    triggerCelebration
  } = useApp();

  // Single Simple Monthly Chart Data (March to August)
  const monthlyData = [
    { month: 'Mar', meals: 310, preventedKg: 120, recoveredKg: 60 },
    { month: 'Apr', meals: 380, preventedKg: 150, recoveredKg: 85 },
    { month: 'May', meals: 420, preventedKg: 180, recoveredKg: 110 },
    { month: 'Jun', meals: 460, preventedKg: 200, recoveredKg: 140 },
    { month: 'Jul', meals: 480, preventedKg: 210, recoveredKg: 160 },
    { month: 'Aug', meals: 500, preventedKg: 220, recoveredKg: 180 }
  ];

  const maxMeals = Math.max(...monthlyData.map(d => d.meals));

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* 1. Header with Export Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Zero-Waste Intelligence
            </span>
            <span className="text-xs text-slate-400">• Verified Impact Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Ecosystem Impact & Rewards 🌱
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Real-time analytics measuring prevention, safe redistribution, and circular organic recovery.
          </p>
        </div>

        <button
          onClick={() => navigate('reports')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs self-start sm:self-auto"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          <span>CSR & Tax Audit Documentation</span>
        </button>
      </div>

      {/* 2. Core 4 Impact Cards & RescueBite Score */}
      <ImpactCard />

      {/* 3. This Month's Impact Summary Highlights */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Monthly Benchmark
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
              This Month's Verified Impact ({currentUser.name})
            </h3>
          </div>

          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
            August 2026
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 text-center">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Meals Saved</span>
            <span className="text-xl font-extrabold text-emerald-700 block mt-1">500</span>
            <span className="text-[10px] text-slate-500 font-medium">To local shelters</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Waste Prevented</span>
            <span className="text-xl font-extrabold text-purple-700 block mt-1">220 kg</span>
            <span className="text-[10px] text-slate-500 font-medium">Demand tuned</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Cost Preserved</span>
            <span className="text-xl font-extrabold text-slate-900 block mt-1">₹15,000</span>
            <span className="text-[10px] text-slate-500 font-medium">Kitchen savings</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Redistributions</span>
            <span className="text-xl font-extrabold text-blue-700 block mt-1">12</span>
            <span className="text-[10px] text-slate-500 font-medium">100% on-time</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Recovery Pickups</span>
            <span className="text-xl font-extrabold text-amber-700 block mt-1">8</span>
            <span className="text-[10px] text-slate-500 font-medium">Compost / Biogas</span>
          </div>
        </div>

        {/* 4. Single Clean Monthly Chart (No Clutter) */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">
              6-Month Circular Progress Trajectory (Meals Saved vs. Waste Diverted)
            </span>
            <span className="text-[11px] font-bold text-emerald-600">
              📈 +61% Zero-Waste Growth
            </span>
          </div>

          {/* Bar Chart Visualization */}
          <div className="h-44 w-full flex items-end justify-between gap-3 pt-6 px-2">
            {monthlyData.map(d => {
              const heightPercent = Math.round((d.meals / maxMeals) * 100);
              return (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] font-mono font-bold text-slate-500 group-hover:text-emerald-700 transition">
                    {d.meals}
                  </span>
                  
                  <div className="w-full max-w-[48px] bg-slate-100 rounded-t-xl overflow-hidden flex flex-col justify-end h-32">
                    <div
                      className="w-full bg-linear-to-t from-emerald-700 to-emerald-500 rounded-t-xl transition-all duration-500 group-hover:brightness-110"
                      style={{ height: `${heightPercent}%` }}
                    ></div>
                  </div>

                  <span className="text-xs font-bold text-slate-700">
                    {d.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
