import React from 'react';
import { useApp } from '../context/AppContext';
import { PredictionCard } from '../components/PredictionCard';
import { SurplusRiskAlert } from '../components/SurplusRiskAlert';
import { DeadlineTimer } from '../components/DeadlineTimer';
import {
  Sparkles,
  PlusCircle,
  BarChart3,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Recycle,
  Truck,
  HeartHandshake
} from 'lucide-react';

export function ProviderDashboard() {
  const {
    currentUser,
    surplusItems,
    navigate,
    setSelectedSurplusId,
    setActiveTrackingId
  } = useApp();

  const activeSurplus = surplusItems.filter(item => item.trackingStage < 7);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* 1. Welcoming Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Food Provider Portal
            </span>
            <span className="text-xs text-slate-400">• Indiranagar Kitchen</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Good Morning, {currentUser.name} 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Predict demand, prevent overproduction, and report surplus in under 1 minute.
          </p>
        </div>

        {/* Verification Pill */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>FSSAI Verified Kitchen</span>
        </div>
      </div>

      {/* 2. Three Main Actions (Large touch-friendly cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Action 1: Check Demand */}
        <button
          onClick={() => {
            const el = document.getElementById('demand-forecast-card');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="p-5 sm:p-6 rounded-3xl bg-linear-to-br from-slate-900 to-slate-950 text-white text-left transition hover:scale-[1.02] active:scale-[0.98] shadow-md flex flex-col justify-between group"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
            🔮
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
              Step 1: Prevent
            </span>
            <h3 className="text-base font-extrabold text-white mt-0.5">
              Check Demand Prediction
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Prevent kitchen overproduction today.
            </p>
          </div>
        </button>

        {/* Action 2: Add Surplus (Primary Highlight) */}
        <button
          onClick={() => navigate('add-surplus')}
          className="p-5 sm:p-6 rounded-3xl bg-linear-to-br from-emerald-600 to-emerald-800 text-white text-left transition hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-emerald-700/25 flex flex-col justify-between ring-4 ring-emerald-500/20 group"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
            🍱
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-200">
              Step 2: Act &lt;1 Min
            </span>
            <h3 className="text-base font-extrabold text-white mt-0.5">
              Add Food Surplus
            </h3>
            <p className="text-xs text-emerald-100 mt-1">
              Classify & match with nearest NGOs.
            </p>
          </div>
        </button>

        {/* Action 3: View Impact */}
        <button
          onClick={() => navigate('impact')}
          className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 text-slate-900 text-left transition hover:scale-[1.02] active:scale-[0.98] shadow-md flex flex-col justify-between group hover:border-slate-300"
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
            📊
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
              Step 3: Measure
            </span>
            <h3 className="text-base font-extrabold text-slate-900 mt-0.5">
              View Impact & Score
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Earn rewards & download CSR audit tax files.
            </p>
          </div>
        </button>

      </div>

      {/* 3. Today's Demand Prediction */}
      <div id="demand-forecast-card">
        <PredictionCard />
      </div>

      {/* 4. Proactive Surplus Risk Alert */}
      <SurplusRiskAlert
        title="High Surplus Risk Detected (Indiranagar Zone)"
        description="Rainy afternoon forecast suggests 15% lower dinner footfall. Prepare early NGO redistribution or adjust evening prep."
        surplusRange="50 to 80 meals"
        timeRemaining="2 hours 45 minutes"
        onAction={() => navigate('add-surplus')}
      />

      {/* 5. Active Surplus Requests & Timeline */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Live Operations
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
              Active Surplus & Recovery Requests
            </h3>
          </div>

          <button
            onClick={() => navigate('add-surplus')}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition"
          >
            + New Surplus Item
          </button>
        </div>

        {activeSurplus.length === 0 ? (
          <div className="py-12 text-center text-slate-400 space-y-2">
            <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500/60" />
            <h4 className="text-sm font-bold text-slate-800">All surplus successfully redistributed!</h4>
            <p className="text-xs text-slate-400">Zero active waste pending in kitchen.</p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {activeSurplus.map(item => {
              const isUrgent = item.status === 'YELLOW';
              const isRecovery = item.status === 'RED';

              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50"
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xl shrink-0 ${
                      isRecovery ? 'bg-rose-100 text-rose-800' : isUrgent ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {isRecovery ? '♻️' : isUrgent ? '⏳' : '🍱'}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                          isRecovery ? 'bg-rose-100 text-rose-800' : isUrgent ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {item.classificationTitle || 'Active'}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {item.foodCategory}
                        </span>
                      </div>

                      <h4 className="text-sm font-extrabold text-slate-900 mt-1">
                        {item.foodName}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        Quantity: <strong>{item.quantityServings ? `${item.quantityServings} servings` : `${item.quantityKg} kg`}</strong> • {item.packaging} Packaging
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/60">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">
                        Status
                      </span>
                      <span className="text-xs font-bold text-slate-800">
                        {item.matchStatus} {item.assignedRecipient ? `(${item.assignedRecipient})` : ''}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedSurplusId(item.id);
                        setActiveTrackingId(item.id);
                        if (item.trackingStage >= 4) navigate('tracking');
                        else navigate('matching');
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-2xs"
                    >
                      <span>{item.trackingStage >= 4 ? 'Track Pickup' : 'Find Recipient'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
