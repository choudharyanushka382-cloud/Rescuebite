import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Recycle,
  ShieldCheck,
  ArrowRight,
  Info,
  HeartHandshake,
  Tag
} from 'lucide-react';
import { DISCLAIMER_TEXT } from '../utils/classificationLogic';

export function ClassificationCard({
  classification,
  foodItem,
  onPrimaryAction,
  onSecondaryAction
}) {
  const isGreen = classification.status === 'GREEN';
  const isYellow = classification.status === 'YELLOW';
  const isRed = classification.status === 'RED';

  let config = {
    badge: '🟢 SAFE TO REDISTRIBUTE',
    cardBg: 'bg-emerald-50/50 border-emerald-300',
    headerBg: 'from-emerald-600 to-emerald-800',
    titleColor: 'text-emerald-900',
    accentColor: 'emerald',
    icon: CheckCircle2,
    mainCta: 'Match Recipient (NGO / Shelter)',
    ctaBg: 'bg-emerald-600 hover:bg-emerald-700 text-white'
  };

  if (isYellow) {
    config = {
      badge: '🟡 URGENT REDISTRIBUTION',
      cardBg: 'bg-amber-50/60 border-amber-300',
      headerBg: 'from-amber-500 to-amber-700',
      titleColor: 'text-amber-950',
      accentColor: 'amber',
      icon: Clock,
      mainCta: 'Find Fastest Match (<18m ETA)',
      ctaBg: 'bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold'
    };
  } else if (isRed) {
    config = {
      badge: '🔴 ROUTE TO RECOVERY',
      cardBg: 'bg-rose-50/60 border-rose-300',
      headerBg: 'from-rose-600 to-rose-800',
      titleColor: 'text-rose-950',
      accentColor: 'rose',
      icon: Recycle,
      mainCta: 'Find Recovery Partner (Compost / Biogas)',
      ctaBg: 'bg-rose-600 hover:bg-rose-700 text-white'
    };
  }

  const Icon = config.icon;

  return (
    <div className={`rounded-3xl border-2 shadow-md overflow-hidden transition-all ${config.cardBg}`}>
      
      {/* Top Banner */}
      <div className={`p-5 sm:p-6 bg-linear-to-r ${config.headerBg} text-white flex items-center justify-between`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
            <Icon className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/80">
              Prototype Decision Support
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
              {classification.title}
            </h2>
          </div>
        </div>

        <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-bold backdrop-blur-xs">
          {foodItem?.foodCategory || 'Food Item'}
        </span>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8 space-y-6">
        
        {/* Item Summary Pill */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              {foodItem?.foodName || 'Veg Dum Biryani'}
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Category: {foodItem?.foodCategory || 'Cooked Meal'} • Type: {foodItem?.foodType || 'Veg'} • Storage: {foodItem?.storageCondition || 'Properly Stored'}
            </p>
          </div>

          <div className="text-right">
            <span className="text-lg font-black text-slate-900">
              {foodItem?.quantityServings ? `${foodItem.quantityServings} servings` : `${foodItem?.quantityKg || 50} kg`}
            </span>
            <span className="block text-[11px] font-semibold text-emerald-600">
              {foodItem?.packaging || 'Covered'} Packaging
            </span>
          </div>
        </div>

        {/* Why this classification? */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-700">
            <Info className="w-4 h-4 text-emerald-600" />
            <span>Why this classification?</span>
          </div>

          <p className="text-xs font-medium text-slate-700 leading-relaxed">
            {classification.explanation}
          </p>

          <ul className="space-y-1.5 pt-1">
            {classification.reasons.map((reason, idx) => (
              <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={onPrimaryAction}
            className={`w-full sm:flex-1 py-3.5 px-6 rounded-2xl text-xs font-black transition-all shadow-lg flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] ${config.ctaBg}`}
          >
            <span>{config.mainCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {!isRed && (
            <button
              onClick={onSecondaryAction}
              className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 transition flex items-center justify-center gap-1.5"
            >
              <Tag className="w-4 h-4 text-slate-400" />
              <span>Offer at Social Discount</span>
            </button>
          )}
        </div>

        {/* Mandatory Food Safety Disclaimer */}
        <div className="p-3.5 rounded-xl bg-slate-100/90 border border-slate-200 flex items-start gap-2.5 text-[11px] text-slate-500 leading-relaxed font-medium">
          <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <span>{DISCLAIMER_TEXT}</span>
        </div>

      </div>
    </div>
  );
}
