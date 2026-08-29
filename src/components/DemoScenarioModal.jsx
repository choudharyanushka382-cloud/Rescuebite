import React from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_SCENARIOS } from '../data/demoScenarios';
import {
  X,
  PlayCircle,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw
} from 'lucide-react';

export function DemoScenarioModal() {
  const {
    isScenarioModalOpen,
    setIsScenarioModalOpen,
    navigate,
    switchRole,
    resetDemoData
  } = useApp();

  if (!isScenarioModalOpen) return null;

  const handleRunScenario = (scenario) => {
    switchRole(scenario.role);
    navigate(scenario.targetPage, scenario.role);
    setIsScenarioModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <PlayCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                Hackathon Script & Story Flow
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                RescueBite Guided Demo Scenarios
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsScenarioModalOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-600 my-4 leading-relaxed font-medium">
          Click any of the 8 canonical scenarios below to instantly demonstrate that specific ecosystem interaction to judges or stakeholders:
        </p>

        {/* 8 Scenarios Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-2">
          {DEMO_SCENARIOS.map(sc => (
            <div
              key={sc.id}
              onClick={() => handleRunScenario(sc)}
              className="p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 group-hover:bg-emerald-100 text-slate-700 group-hover:text-emerald-800 text-[10px] font-extrabold">
                    {sc.badge}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    Step {sc.stepNumber} of 8
                  </span>
                </div>

                <h4 className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-900">
                  {sc.headline}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  {sc.description}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600 group-hover:text-emerald-700">
                <span>{sc.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-5 mt-4 border-t border-slate-100">
          <button
            onClick={() => { resetDemoData(); setIsScenarioModalOpen(false); }}
            className="text-xs font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo State</span>
          </button>

          <button
            onClick={() => setIsScenarioModalOpen(false)}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
}
