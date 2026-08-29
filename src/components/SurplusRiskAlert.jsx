import React from 'react';
import { AlertCircle, Clock, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SurplusRiskAlert({
  title = "High Surplus Risk Detected",
  description = "Current event attendance is lower than anticipated.",
  surplusRange = "180 to 250 meals",
  timeRemaining = "3 hours 20 minutes",
  onAction = null
}) {
  const { navigate } = useApp();

  const handleAction = () => {
    if (onAction) onAction();
    else navigate('matching');
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-linear-to-br from-amber-500/10 via-amber-500/5 to-white border-2 border-amber-300 shadow-sm relative overflow-hidden">
      {/* Decorative pulse indicator */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
        <span>Proactive Action</span>
      </div>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <AlertCircle className="w-6 h-6" />
        </div>

        <div className="flex-1 min-w-0 pr-16 sm:pr-0">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
            Early Intervention Alert
          </span>
          <h3 className="text-lg font-extrabold text-slate-900 leading-tight mt-0.5">
            ⚠️ {title}
          </h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            {description}
          </p>

          {/* Key Metric Highlights */}
          <div className="flex flex-wrap items-center gap-4 my-3 text-xs font-bold">
            <div className="flex items-center gap-1.5 text-amber-900 bg-amber-100/80 px-2.5 py-1 rounded-lg border border-amber-200">
              <span>Potential Surplus:</span>
              <span className="text-amber-800 font-extrabold">{surplusRange}</span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>Time Remaining: {timeRemaining}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 font-medium">
            💡 Line up verified NGO recipients now before food preparation officially closes to avoid last-minute panic.
          </p>

          <div className="mt-4">
            <button
              onClick={handleAction}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Prepare Redistribution</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
