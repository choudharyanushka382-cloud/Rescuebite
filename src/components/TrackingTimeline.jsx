import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Truck,
  MapPin,
  ShieldCheck,
  Phone,
  User,
  Navigation,
  ArrowRight,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function TrackingTimeline({
  surplusItem,
  onAdvanceStage = null
}) {
  const { advanceTrackingStage, navigate } = useApp();

  const stages = [
    { stage: 1, label: 'Surplus Created', desc: 'Logged by kitchen staff' },
    { stage: 2, label: 'Classified', desc: 'Safety decision verified' },
    { stage: 3, label: 'Match Found', desc: 'Optimal recipient selected' },
    { stage: 4, label: 'Request Accepted', desc: 'NGO / Recovery confirmed' },
    { stage: 5, label: 'Pickup Assigned', desc: 'Driver en route to kitchen' },
    { stage: 6, label: 'Food Collected', desc: 'Loaded & temperature verified' },
    { stage: 7, label: 'Delivered / Recovered', desc: 'Handed over to beneficiaries' }
  ];

  const currentStage = surplusItem?.trackingStage || 4;
  const isDelivered = currentStage >= 7;

  const handleAdvance = (next) => {
    if (onAdvanceStage) onAdvanceStage(next);
    else advanceTrackingStage(surplusItem?.id, next);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
      
      {/* Top Banner with ETA and Urgent Deadline */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-extrabold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span>Live Logistics Tracking</span>
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Tracking #{surplusItem?.id?.toUpperCase() || 'TXN-001'}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
            {surplusItem?.foodName || 'Veg Dum Biryani'}
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Recipient: <strong>{surplusItem?.assignedRecipient || 'Hope Food Foundation'}</strong> • {surplusItem?.quantityServings ? `${surplusItem.quantityServings} servings` : `${surplusItem?.quantityKg || 50} kg`}
          </p>
        </div>

        {/* ETA & Urgent Deadline Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {!isDelivered ? (
            <>
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">
                  Pickup ETA
                </span>
                <span className="text-sm font-extrabold text-blue-700 font-mono">
                  ~12 mins away
                </span>
              </div>

              {surplusItem?.minutesRemaining <= 60 && (
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-center">
                  <span className="text-[10px] font-bold uppercase text-amber-700 block">
                    Redistribution Deadline
                  </span>
                  <span className="text-sm font-extrabold text-amber-900 font-mono">
                    00:38:42
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 font-extrabold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Delivery Completed & Verified 🎉</span>
            </div>
          )}
        </div>
      </div>

      {/* Interactive 7-Step Horizontal Timeline */}
      <div className="py-2 overflow-x-auto">
        <div className="min-w-[620px] flex items-center justify-between relative">
          
          {/* Connector line */}
          <div className="absolute top-4 left-4 right-4 h-1 bg-slate-100 -z-0">
            <div
              className="h-full bg-emerald-600 transition-all duration-500"
              style={{ width: `${((Math.min(currentStage, 7) - 1) / 6) * 100}%` }}
            ></div>
          </div>

          {stages.map((st) => {
            const isPassed = currentStage >= st.stage;
            const isCurrent = currentStage === st.stage;

            return (
              <div key={st.stage} className="flex flex-col items-center text-center relative z-10 w-24">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-xs ${
                  isPassed
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                    : isCurrent
                    ? 'bg-blue-600 text-white ring-4 ring-blue-100 animate-pulse'
                    : 'bg-white border-2 border-slate-300 text-slate-400'
                }`}>
                  {isPassed ? <CheckCircle2 className="w-4 h-4" /> : st.stage}
                </div>

                <span className={`text-[11px] font-bold mt-2 leading-tight ${
                  isCurrent ? 'text-blue-700' : isPassed ? 'text-slate-900' : 'text-slate-400'
                }`}>
                  {st.label}
                </span>
                <span className="text-[9px] text-slate-400 mt-0.5 leading-none">
                  {st.desc}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Simulated Route Map View */}
      <div className="rounded-3xl border border-slate-200 bg-slate-900 p-5 text-white relative overflow-hidden">
        {/* Abstract Map Background Grid */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Navigation className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                Simulated Route Navigation
              </span>
              <h4 className="text-sm font-bold text-white mt-0.5">
                Green Spoon (Indiranagar) ➔ Hope Food (Koramangala)
              </h4>
              <p className="text-xs text-slate-300 font-mono mt-0.5">
                Route: 2.1 km • 100ft Road Corridor • Traffic: Light
              </p>
            </div>
          </div>

          {/* Assigned Driver Card */}
          <div className="bg-slate-800/90 rounded-2xl p-3 border border-slate-700 flex items-center gap-3 backdrop-blur-md">
            <div className="w-9 h-9 rounded-xl bg-slate-700 flex items-center justify-center text-slate-300 font-bold text-xs">
              👨‍✈️
            </div>
            <div className="text-left">
              <h5 className="text-xs font-bold text-white">Ramesh K. (EV Van)</h5>
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> Temperature Regulated
              </span>
            </div>
            <button className="p-2 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 transition">
              <Phone className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Demo State Advancement Controls */}
      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
            Hackathon Demo Driver Simulator
          </span>
          <p className="text-xs text-slate-600 font-medium">
            Advance logistics stages in real-time to simulate completed pickup & delivery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {currentStage < 5 && (
            <button
              onClick={() => handleAdvance(5)}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-2xs"
            >
              1. Assign Pickup
            </button>
          )}

          {currentStage < 6 && (
            <button
              onClick={() => handleAdvance(6)}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-2xs"
            >
              2. Mark Collected
            </button>
          )}

          {currentStage < 7 && (
            <button
              onClick={() => handleAdvance(7)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-md shadow-emerald-600/20"
            >
              3. Mark Delivered 🎉
            </button>
          )}

          {isDelivered && (
            <button
              onClick={() => navigate('impact')}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-md flex items-center gap-1.5"
            >
              <span>View Impact Rewards</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}
