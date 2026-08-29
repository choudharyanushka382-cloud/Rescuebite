import React from 'react';
import {
  Star,
  MapPin,
  Users,
  Truck,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Phone
} from 'lucide-react';

export function MatchCard({
  match,
  surplusItem,
  onSendRequest,
  isBestMatch = false
}) {
  return (
    <div className={`rounded-3xl p-6 border-2 transition-all ${
      isBestMatch
        ? 'bg-emerald-50/40 border-emerald-400 shadow-md ring-4 ring-emerald-500/10'
        : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
    }`}>
      
      {/* Top Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            {isBestMatch && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold shadow-2xs">
                <Star className="w-3 h-3 fill-current" />
                <span>#1 Best Match</span>
              </span>
            )}
            <span className="text-xs font-semibold text-slate-500">
              {match.category || 'NGO Partner'}
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-slate-900 mt-1">
            {match.name}
          </h3>
          
          <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{match.address || 'Koramangala 4th Block'}</span>
          </p>
        </div>

        {/* Match Percentage Pill */}
        <div className="text-right">
          <div className={`inline-block px-3.5 py-1.5 rounded-2xl font-mono text-base font-black ${
            match.matchScore >= 90
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : 'bg-blue-100 text-blue-800 border border-blue-300'
          }`}>
            {match.matchScore}% Match
          </div>
          <span className="block text-[10px] font-bold text-slate-400 uppercase mt-0.5">
            Compatibility Score
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-4">
        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
            <MapPin className="w-3 h-3" /> Distance
          </span>
          <span className="text-xs font-bold text-slate-900 block mt-0.5">
            {match.distanceKm} km away
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
            <Users className="w-3 h-3" /> Capacity
          </span>
          <span className="text-xs font-bold text-slate-900 block mt-0.5">
            {match.currentCapacity} meals
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
            <Truck className="w-3 h-3" /> Pickup Ready
          </span>
          <span className="text-xs font-bold text-emerald-700 block mt-0.5">
            {match.pickupAvailable ? 'Driver Available' : 'Self Arranged'}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <span className="text-[10px] font-bold uppercase text-slate-400 flex items-center gap-1">
            <Clock className="w-3 h-3" /> Pickup ETA
          </span>
          <span className="text-xs font-bold text-slate-900 block mt-0.5">
            ~{match.estimatedPickupMinutes} minutes
          </span>
        </div>
      </div>

      {/* Match Reasons Checklist */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200 mb-5">
        <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500 block mb-2">
          Why this is recommended:
        </span>
        <ul className="space-y-1">
          {match.matchReasons?.map((reason, idx) => (
            <li key={idx} className="text-xs text-slate-700 flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action CTA */}
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-slate-500 font-medium hidden sm:flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>FSSAI Registered Partner</span>
        </div>

        <button
          onClick={() => onSendRequest(match)}
          className={`py-3 px-6 rounded-xl text-xs font-extrabold transition-all shadow-md flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] ${
            isBestMatch
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20'
              : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
        >
          <span>Send Match Request</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
