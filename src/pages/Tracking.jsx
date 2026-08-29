import React from 'react';
import { useApp } from '../context/AppContext';
import { TrackingTimeline } from '../components/TrackingTimeline';
import { ArrowLeft, CheckCircle2, ShieldCheck, Phone, Navigation } from 'lucide-react';

export function Tracking() {
  const {
    activeTrackingItem,
    surplusItems,
    setActiveTrackingId,
    navigate
  } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
            Real-Time Logistics Telemetry
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
            🚚 Pickup & Live Tracking
          </h1>
        </div>

        {/* Item selector if multiple exist */}
        {surplusItems.length > 1 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold">Active Item:</span>
            <select
              value={activeTrackingItem?.id || ''}
              onChange={e => setActiveTrackingId(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800 shadow-2xs focus:outline-emerald-600"
            >
              {surplusItems.map(item => (
                <option key={item.id} value={item.id}>
                  {item.foodName} ({item.matchStatus})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Main Live Tracking Component */}
      <TrackingTimeline surplusItem={activeTrackingItem} />

      {/* Back to dashboard */}
      <div className="flex justify-start pt-2">
        <button
          onClick={() => navigate('provider')}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Operations</span>
        </button>
      </div>

    </div>
  );
}
