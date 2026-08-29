import React, { useState } from 'react';
import { CheckSquare, Square, Recycle, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';
import { calculateSegregationScore } from '../utils/classificationLogic';

export function SegregationCheck({ onChange = null, initialChecklist = null }) {
  const [checklist, setChecklist] = useState(initialChecklist || {
    noPlastic: true,
    noGlass: true,
    noMetal: true,
    noChemicals: true,
    organicSeparated: true
  });

  const toggleItem = (key) => {
    const updated = { ...checklist, [key]: !checklist[key] };
    setChecklist(updated);
    if (onChange) onChange(calculateSegregationScore(updated));
  };

  const scoreResult = calculateSegregationScore(checklist);

  const items = [
    { key: 'noPlastic', label: 'Food waste strictly separated from plastic wrappers & containers' },
    { key: 'noGlass', label: 'Food waste separated from glass bottles & tableware' },
    { key: 'noMetal', label: 'Food waste separated from aluminum foil, cans & cutlery' },
    { key: 'noChemicals', label: 'No cleaning detergents, sanitizers, or harmful chemicals mixed' },
    { key: 'organicSeparated', label: '100% biodegradable organic scraps placed in designated clean bin' }
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
            <Recycle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              Recovery Workflow
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
              ♻️ Segregation Quality Check
            </h3>
          </div>
        </div>

        {/* Quality Score Badge */}
        <div className={`px-3.5 py-1.5 rounded-2xl border text-xs font-black self-start sm:self-auto ${scoreResult.badgeClass}`}>
          {scoreResult.score}% {scoreResult.rating}
        </div>
      </div>

      <p className="text-xs text-slate-500 font-medium leading-relaxed">
        Verify the 5 segregation standards below to maximize compost value and earn sustainability credits.
      </p>

      {/* Checklist items */}
      <div className="space-y-2.5">
        {items.map(item => {
          const isChecked = checklist[item.key];
          return (
            <div
              key={item.key}
              onClick={() => toggleItem(item.key)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                isChecked
                  ? 'bg-emerald-50/50 border-emerald-300 text-slate-900'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <div className={`w-5 h-5 rounded-lg flex items-center justify-center transition-colors ${
                isChecked ? 'bg-emerald-600 text-white' : 'border-2 border-slate-400 bg-white'
              }`}>
                {isChecked && <span className="text-xs font-bold">✓</span>}
              </div>
              <span className="text-xs font-semibold leading-snug">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Educational Non-Punitive Tip Banner */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 leading-relaxed font-medium">
          <p className="font-bold text-slate-800">
            {scoreResult.tip}
          </p>
          <p className="text-slate-500 mt-0.5">
            {scoreResult.explanation}
          </p>
        </div>
      </div>

    </div>
  );
}
