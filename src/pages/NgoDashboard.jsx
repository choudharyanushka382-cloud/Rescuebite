import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  HeartHandshake,
  MapPin,
  Clock,
  CheckCircle2,
  Sliders,
  Filter,
  ArrowRight,
  ShieldCheck,
  Building2,
  AlertTriangle,
  Sparkles,
  Users
} from 'lucide-react';

export function NgoDashboard() {
  const {
    currentUser,
    surplusItems,
    confirmMatch,
    updateNgoCapacity,
    navigate,
    triggerCelebration
  } = useApp();

  const [dietFilter, setDietFilter] = useState('All'); // 'All' | 'Veg' | 'Non-Veg'
  const [urgencyFilter, setUrgencyFilter] = useState('All'); // 'All' | 'Urgent'
  const [newCapacityInput, setNewCapacityInput] = useState(currentUser.currentCapacity || 120);

  // Available edible surplus only
  const availableFood = surplusItems.filter(item => {
    if (item.status === 'RED') return false; // Recovery only
    if (item.trackingStage >= 6) return false; // Already delivered
    if (dietFilter !== 'All' && item.foodType !== dietFilter) return false;
    if (urgencyFilter === 'Urgent' && item.status !== 'YELLOW') return false;
    return true;
  });

  const handleClaim = (item) => {
    confirmMatch(item.id, {
      recipientId: currentUser.id,
      recipientName: currentUser.name,
      score: 96,
      quantity: item.quantityServings || 50
    });
  };

  const handleSaveCapacity = (e) => {
    e.preventDefault();
    updateNgoCapacity(currentUser.id, newCapacityInput);
    triggerCelebration();
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* 1. Header with Role Information */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
              Food Recipient Hub (NGO)
            </span>
            <span className="text-xs text-slate-400">• Koramangala Station</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Available Food Near You 🍱
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Discover and claim fresh surplus meals within your active distribution radius.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-blue-50 text-blue-800 border border-blue-200 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-blue-600" />
          <span>Verified NGO Recipient</span>
        </div>
      </div>

      {/* 2. Receiving Capacity Card (Interactive updater) */}
      <div className="bg-linear-to-br from-blue-900 to-slate-900 rounded-3xl p-6 sm:p-7 text-white shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-extrabold uppercase">
                ⚡ Today's Receiving Capacity
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Syncs with Smart Match Engine
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
              {currentUser.currentCapacity || 120} of {currentUser.totalCapacity || 200} meals available
            </h2>
            <p className="text-xs text-slate-300">
              Current kitchen intake capability for dinner distribution tonight.
            </p>
          </div>

          {/* Quick capacity adjuster form */}
          <form onSubmit={handleSaveCapacity} className="flex items-center gap-2 self-start sm:self-auto bg-white/10 p-2 rounded-2xl border border-white/20">
            <input
              type="number"
              min="0"
              max={currentUser.totalCapacity || 300}
              value={newCapacityInput}
              onChange={e => setNewCapacityInput(e.target.value)}
              className="w-24 px-3 py-2 bg-white text-slate-900 rounded-xl text-xs font-black text-center focus:outline-hidden"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-extrabold rounded-xl transition shadow-xs"
            >
              Update Capacity
            </button>
          </form>
        </div>

        {/* Capacity bar */}
        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-400 rounded-full transition-all duration-500"
            style={{ width: `${((currentUser.currentCapacity || 120) / (currentUser.totalCapacity || 200)) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* 3. Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-700">Filter Feed:</span>

          {/* Diet filters */}
          <button
            onClick={() => setDietFilter('All')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition ${dietFilter === 'All' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}
          >
            All Food
          </button>
          <button
            onClick={() => setDietFilter('Veg')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition ${dietFilter === 'Veg' ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-slate-100 text-slate-600'}`}
          >
            🥦 Veg Only
          </button>
          <button
            onClick={() => setDietFilter('Non-Veg')}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition ${dietFilter === 'Non-Veg' ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-slate-100 text-slate-600'}`}
          >
            🍗 Non-Veg
          </button>
        </div>

        {/* Urgency Filter */}
        <button
          onClick={() => setUrgencyFilter(prev => prev === 'Urgent' ? 'All' : 'Urgent')}
          className={`px-3 py-1 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
            urgencyFilter === 'Urgent' ? 'bg-amber-500 text-slate-950 border-amber-600 font-extrabold' : 'bg-slate-50 text-slate-600 border-slate-200'
          }`}
        >
          <span>🟡 Urgent Priority (&lt;45m)</span>
        </button>
      </div>

      {/* 4. Available Food Cards Grid */}
      {availableFood.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 space-y-2">
          <CheckCircle2 className="w-10 h-10 mx-auto text-blue-500/60" />
          <h4 className="text-base font-bold text-slate-800">No surplus listings match your current filters</h4>
          <p className="text-xs text-slate-400">Try resetting filters to see all available nearby surplus.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableFood.map(item => {
            const isUrgent = item.status === 'YELLOW';

            return (
              <div
                key={item.id}
                className={`p-5 rounded-3xl border-2 transition-all flex flex-col justify-between ${
                  isUrgent
                    ? 'bg-amber-50/40 border-amber-300 shadow-sm'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      isUrgent ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                    }`}>
                      {isUrgent ? '⏳ Urgent Collection' : '🟢 Fresh Redistribution'}
                    </span>

                    <span className="text-xs font-bold text-slate-500">
                      {item.foodType}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900">
                    {item.foodName}
                  </h3>

                  <div className="text-lg font-black text-emerald-700 mt-1">
                    {item.quantityServings ? `${item.quantityServings} meals` : `${item.quantityKg} kg`}
                  </div>

                  {/* Metadata Chips */}
                  <div className="space-y-1.5 my-3 text-xs text-slate-600 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.location || 'Indiranagar'} (2.1 km away)</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Collection window: {item.minutesRemaining <= 60 ? 'Urgent (<45 mins)' : 'Within 2 hours'}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>Provider: <strong>{item.providerName || 'Green Spoon Restaurant'}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Claim Button */}
                <div className="pt-4 border-t border-slate-100 mt-2">
                  <button
                    onClick={() => handleClaim(item)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-md hover:scale-[1.01]"
                  >
                    <span>Accept & Dispatch Pickup</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
