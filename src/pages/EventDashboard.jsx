import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  PartyPopper,
  Users,
  Utensils,
  Clock,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Sliders
} from 'lucide-react';

export function EventDashboard() {
  const { currentUser, navigate, triggerCelebration } = useApp();

  const [eventData, setEventData] = useState({
    name: 'Mehta & Kapoor Grand Wedding Reception',
    venue: 'Palace Grounds Banquet Hall 3, Bengaluru',
    expectedGuests: 1000,
    currentAttendance: 750,
    mealsPrepared: 950,
    mealsConsumed: 700,
    hoursRemaining: '03:20',
    buffetClosesAt: '10:30 PM'
  });

  const estimatedSurplus = Math.max(0, eventData.mealsPrepared - (eventData.mealsConsumed + (eventData.expectedGuests - eventData.currentAttendance) * 0.4));
  const surplusRangeMin = Math.round(estimatedSurplus * 0.85);
  const surplusRangeMax = Math.round(estimatedSurplus * 1.15);

  const isHighRisk = estimatedSurplus >= 120;

  const handleSimulateSurplus = () => {
    triggerCelebration();
    navigate('matching');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-700">
              Event & Banquet Mode
            </span>
            <span className="text-xs text-slate-400">• Palace Grounds</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Event Surplus Monitor 🎉
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Monitor real-time guest turnout vs. kitchen buffet load to prepare recipient matching ahead of time.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-purple-50 text-purple-900 border border-purple-200 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-2xs">
          <PartyPopper className="w-4 h-4 text-purple-600" />
          <span>Live Banquet Telemetry</span>
        </div>
      </div>

      {/* 2. Main Event Surplus Monitor Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-purple-200 shadow-md space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-purple-700">
              Live Event in Progress
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              {eventData.name}
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {eventData.venue} • Buffet Closes: {eventData.buffetClosesAt}
            </p>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-purple-50 border border-purple-200 text-purple-900 font-mono text-sm font-extrabold self-start sm:self-auto">
            <Clock className="w-4 h-4 text-purple-600 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{eventData.hoursRemaining} Remaining</span>
          </div>
        </div>

        {/* 4 Attendance / Food Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> Expected Guests
            </span>
            <div className="text-2xl font-black text-slate-900 mt-1">
              {eventData.expectedGuests}
            </div>
            <span className="text-[10px] text-slate-400 font-medium">Invited Headcount</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-blue-600" /> Current Turnout
            </span>
            <div className="text-2xl font-black text-blue-700 mt-1">
              {eventData.currentAttendance}
            </div>
            <span className="text-[10px] text-blue-600 font-bold">75% Attendance Rate</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
              <Utensils className="w-3.5 h-3.5" /> Meals Prepared
            </span>
            <div className="text-2xl font-black text-slate-900 mt-1">
              {eventData.mealsPrepared}
            </div>
            <span className="text-[10px] text-slate-400 font-medium">Full Buffet Stock</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
              <Utensils className="w-3.5 h-3.5 text-emerald-600" /> Meals Consumed
            </span>
            <div className="text-2xl font-black text-emerald-700 mt-1">
              {eventData.mealsConsumed}
            </div>
            <span className="text-[10px] text-emerald-700 font-bold">Plate Count Tracked</span>
          </div>
        </div>

        {/* HIGH RISK WARNING HERO BANNER */}
        <div className="p-6 rounded-3xl bg-linear-to-r from-amber-500/20 via-amber-500/10 to-purple-500/10 border-2 border-amber-400 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-2xl shadow-md">
                ⚠️
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-widest text-amber-900">
                  Real-Time Banquet Analysis
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-0.5">
                  Potential Surplus Risk: <span className="text-amber-800">HIGH</span>
                </h3>
              </div>
            </div>

            <div className="p-3 bg-white rounded-2xl border border-amber-300 shadow-2xs text-left sm:text-right">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                Estimated Event Surplus
              </span>
              <span className="text-xl font-black text-amber-900">
                180 – 250 meals
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed font-medium">
            Based on current attendance trends and 3 hours remaining before banquet conclusion, you have an estimated surplus of <strong>180 to 250 meals</strong> of freshly catered appetizers, gravies, and biryanis.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={handleSimulateSurplus}
              className="py-3 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs shadow-lg transition flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Prepare Early Matching (Line up NGOs Now)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Attendance Slider to demo real-time reactivity */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>🎛️ Adjust Guest Attendance Simulator:</span>
            <span className="text-purple-700">{eventData.currentAttendance} attendees</span>
          </div>
          <input
            type="range"
            min="500"
            max="1000"
            value={eventData.currentAttendance}
            onChange={(e) => setEventData({ ...eventData, currentAttendance: parseInt(e.target.value, 10) })}
            className="w-full accent-purple-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
            <span>500 (Heavy Rain / Low Turnout)</span>
            <span>750 (Current)</span>
            <span>1000 (100% Full Attendance)</span>
          </div>
        </div>

      </div>

    </div>
  );
}
