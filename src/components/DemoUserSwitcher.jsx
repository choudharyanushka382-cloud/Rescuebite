import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  CheckCircle2,
  Sparkles,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Building2,
  HeartHandshake,
  Recycle,
  PartyPopper,
  ShieldAlert
} from 'lucide-react';

export function DemoUserSwitcher() {
  const {
    isDemoSwitcherOpen,
    setIsDemoSwitcherOpen,
    currentRole,
    switchRole,
    users,
    resetDemoData
  } = useApp();

  if (!isDemoSwitcherOpen) return null;

  const roleConfigs = [
    {
      id: 'provider',
      icon: Building2,
      tag: 'Primary Food Business',
      title: 'Green Spoon Restaurant',
      persona: 'Chef & Restaurant Owner',
      desc: 'Predict demand, reduce kitchen overproduction, and report fresh surplus in <1 minute.',
      color: 'border-emerald-500 bg-emerald-50/50',
      badgeColor: 'bg-emerald-100 text-emerald-800'
    },
    {
      id: 'ngo',
      icon: HeartHandshake,
      tag: 'Food Recipient',
      title: 'Hope Food Foundation',
      persona: 'NGO Shelter & Community Kitchen',
      desc: 'Browse nearby surplus food, adjust meal receiving capacity, and accept automated matches.',
      color: 'border-blue-500 bg-blue-50/50',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      id: 'recovery',
      icon: Recycle,
      tag: 'Circular Partner',
      title: 'EcoCycle Recovery',
      persona: 'Industrial Composting & Biogas Partner',
      desc: 'Accept organic food waste collections, inspect segregation scores, and view recovery economics.',
      color: 'border-amber-500 bg-amber-50/50',
      badgeColor: 'bg-amber-100 text-amber-800'
    },
    {
      id: 'event',
      icon: PartyPopper,
      tag: 'Event & Banquet',
      title: 'Grand Celebration Events',
      persona: 'Wedding & Conference Caterer',
      desc: 'Monitor real-time guest turnout vs. prepared food to arrange early matching before events finish.',
      color: 'border-purple-500 bg-purple-50/50',
      badgeColor: 'bg-purple-100 text-purple-800'
    },
    {
      id: 'admin',
      icon: ShieldAlert,
      tag: 'Platform Governance',
      title: 'RescueBite Admin',
      persona: 'Ecosystem Administrator',
      desc: 'Verify organizations, inspect food safety logs, monitor deliveries, and view ecosystem impact.',
      color: 'border-slate-700 bg-slate-50/70',
      badgeColor: 'bg-slate-800 text-white'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              Interactive Hackathon Demo
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              Explore as Demo User
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Switching personas instantly updates your dashboard, permissions, and contextual data.
            </p>
          </div>

          <button
            onClick={() => setIsDemoSwitcherOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Cards Grid */}
        <div className="grid gap-3.5 my-6">
          {roleConfigs.map(item => {
            const isSelected = currentRole === item.id;
            const user = users[item.id];
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                onClick={() => switchRole(item.id)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer text-left flex items-start gap-4 ${
                  isSelected
                    ? `${item.color} shadow-sm ring-2 ring-emerald-500/20`
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/80'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-2xl shadow-2xs shrink-0">
                  {user?.avatar || '🍽️'}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                        {item.tag}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {item.title}
                      </h4>
                    </div>

                    {isSelected && (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 shrink-0">
                        <CheckCircle2 className="w-4 h-4" /> Active
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-medium text-slate-700 mt-0.5">
                    {item.persona}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer with Reset Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t border-slate-100">
          <button
            onClick={() => { resetDemoData(); setIsDemoSwitcherOpen(false); }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data to Defaults</span>
          </button>

          <button
            onClick={() => setIsDemoSwitcherOpen(false)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs"
          >
            <span>Continue Exploring</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
