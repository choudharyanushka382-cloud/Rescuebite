import React from 'react';
import { useApp } from '../context/AppContext';
import { RecoveryValueCard } from '../components/RecoveryValueCard';
import {
  Recycle,
  MapPin,
  Clock,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Building2,
  Sparkles,
  IndianRupee
} from 'lucide-react';

export function RecoveryDashboard() {
  const {
    currentUser,
    surplusItems,
    confirmMatch,
    navigate,
    triggerCelebration
  } = useApp();

  // Organic waste / expired items
  const recoveryRequests = surplusItems.filter(item => item.foodCategory === 'Raw/Organic Waste' || item.status === 'RED');

  const handleAcceptRecovery = (item) => {
    confirmMatch(item.id, {
      recipientId: currentUser.id,
      recipientName: currentUser.name,
      score: 95,
      quantity: item.quantityKg || 50
    });
    triggerCelebration();
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
              Circular Recovery Desk
            </span>
            <span className="text-xs text-slate-400">• Peenya Industrial Plant</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Available Recovery Requests ♻️
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Collect verified organic food waste and kitchen trimmings for industrial composting and clean biogas.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-amber-50 text-amber-900 border border-amber-200 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <span>Authorized Biogas & Compost Facility</span>
        </div>
      </div>

      {/* 2. Top Monthly Circular Economics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-linear-to-br from-amber-600 to-amber-800 text-white shadow-md">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
            Total Organic Processed
          </span>
          <div className="text-3xl font-black mt-1">
            18,500 <span className="text-base font-semibold text-amber-200">kg</span>
          </div>
          <p className="text-xs text-amber-100 mt-1">
            Converted to organic soil nutrients
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-linear-to-br from-slate-900 to-slate-950 text-white shadow-md">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Clean Biogas Yield
          </span>
          <div className="text-3xl font-black mt-1">
            4,620 <span className="text-base font-semibold text-slate-400">m³</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Clean energy injected into local grid
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-md">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Partner Revenue Generated
          </span>
          <div className="text-3xl font-black text-slate-900 mt-1">
            ₹28,400
          </div>
          <p className="text-xs text-emerald-700 font-bold mt-1">
            Transferred directly to food businesses
          </p>
        </div>
      </div>

      {/* 3. Available Recovery Feed Cards */}
      <div className="space-y-4">
        <h3 className="text-base font-extrabold text-slate-900">
          Pending Organic Feedstock Collections ({recoveryRequests.length})
        </h3>

        {recoveryRequests.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 text-slate-400 space-y-2">
            <CheckCircle2 className="w-10 h-10 mx-auto text-amber-500/60" />
            <h4 className="text-base font-bold text-slate-800">No active recovery requests pending</h4>
            <p className="text-xs text-slate-400">All organic waste has been routed to processing.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recoveryRequests.map(item => (
              <div
                key={item.id}
                className="p-6 rounded-3xl bg-white border-2 border-amber-300 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold uppercase border border-rose-200">
                      🔴 Route to Recovery
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black border border-emerald-300">
                      🟢 92% Excellent Segregation
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900">
                    {item.foodName}
                  </h3>

                  <div className="text-xl font-black text-amber-800 mt-1">
                    {item.quantityKg || 50} kg <span className="text-xs font-semibold text-slate-500">Organic Feedstock</span>
                  </div>

                  {/* Metadata */}
                  <div className="space-y-1.5 my-3 text-xs text-slate-600 font-medium">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.location || '14 Indiranagar 100ft Road'} (4.3 km away)</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Recycle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Suitable Recovery: <strong>Composting / Biogas</strong></span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>Provider: <strong>{item.providerName || 'Green Spoon Restaurant'}</strong></span>
                    </div>
                  </div>

                  {/* Mini Recovery Value breakdown */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex justify-between items-center mb-2 font-bold">
                    <span className="text-slate-600">Estimated Recovery Value:</span>
                    <span className="text-emerald-700">₹100 (₹98 Restaurant Credit)</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={() => handleAcceptRecovery(item)}
                    className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition flex items-center justify-center gap-2 shadow-md hover:scale-[1.01]"
                  >
                    <span>Accept & Dispatch Collection Fleet</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Complete Economic Recovery Value Model */}
      <RecoveryValueCard kgQuantity={50} wasteType="Organic Kitchen Prep Trimmings" segregationScore={92} />

    </div>
  );
}
