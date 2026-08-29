import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MatchCard } from '../components/MatchCard';
import { PartialDistribution } from '../components/PartialDistribution';
import { rankRecipients } from '../utils/matchScoring';
import {
  Sparkles,
  ArrowLeft,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldCheck,
  Building2,
  Users
} from 'lucide-react';

export function Matching() {
  const {
    activeSurplusItem,
    recipients,
    confirmMatch,
    navigate,
    triggerCelebration
  } = useApp();

  const [isSplitMode, setIsSplitMode] = useState(false);

  const rankedRecipients = rankRecipients(activeSurplusItem, recipients);
  const bestMatch = rankedRecipients[0];
  const alternativeMatches = rankedRecipients.slice(1);

  const handleSendRequest = (ngo) => {
    confirmMatch(activeSurplusItem.id, {
      recipientId: ngo.id,
      recipientName: ngo.name,
      score: ngo.matchScore,
      quantity: activeSurplusItem.quantityServings || 50
    });
  };

  const handleConfirmSplit = (splitResult) => {
    confirmMatch(activeSurplusItem.id, {
      recipientId: null,
      recipientName: splitResult.recipientName,
      score: splitResult.score,
      splits: splitResult.splits,
      quantity: activeSurplusItem.quantityServings || 100
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header & Surplus Context Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                Step 3: Smart Matching
              </span>
              <span className="text-xs text-slate-400">• Multi-Factor AI Ranking</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Automated Recipient Matching
            </h1>
          </div>

          {/* Mode Switcher: Single vs Partial Split */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
            <button
              onClick={() => setIsSplitMode(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                !isSplitMode ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Top Ranked Match
            </button>
            <button
              onClick={() => setIsSplitMode(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                isSplitMode ? 'bg-white text-emerald-800 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Multi-NGO Split Mode
            </button>
          </div>
        </div>

        {/* Selected Surplus Item Summary */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xl shadow-2xs">
              🍱
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                {activeSurplusItem?.foodName || 'Veg Dum Biryani'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {activeSurplusItem?.quantityServings ? `${activeSurplusItem.quantityServings} servings` : `${activeSurplusItem?.quantityKg} kg`} • {activeSurplusItem?.foodCategory} • {activeSurplusItem?.foodType}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
              activeSurplusItem?.status === 'YELLOW' ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
            }`}>
              {activeSurplusItem?.classificationTitle || 'READY FOR REDISTRIBUTION'}
            </span>
          </div>
        </div>

      </div>

      {/* MATCHING CONTENT: EITHER SPLIT OR SINGLE */}
      {isSplitMode ? (
        <div className="space-y-6 animate-in fade-in duration-200">
          <PartialDistribution
            totalQuantity={activeSurplusItem?.quantityServings || 100}
            recipients={rankedRecipients}
            onConfirmSplit={handleConfirmSplit}
          />
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          {/* #1 BEST MATCH HERO CARD */}
          {bestMatch && (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Recommended Highest Compatibility Recipient</span>
                </span>
                <span className="text-xs font-bold text-slate-400">
                  Calculated from 5 weighted factors
                </span>
              </div>

              <MatchCard
                match={bestMatch}
                surplusItem={activeSurplusItem}
                onSendRequest={handleSendRequest}
                isBestMatch={true}
              />
            </div>
          )}

          {/* Alternative Ranked Matches */}
          {alternativeMatches.length > 0 && (
            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 px-2">
                Alternative Verified Matches Nearby ({alternativeMatches.length})
              </h3>

              <div className="space-y-3">
                {alternativeMatches.map(match => (
                  <MatchCard
                    key={match.id}
                    match={match}
                    surplusItem={activeSurplusItem}
                    onSendRequest={handleSendRequest}
                    isBestMatch={false}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Match Scoring Formula Transparency Note */}
          <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2 font-bold text-slate-800">
              <Info className="w-4 h-4 text-emerald-600" />
              <span>How RescueBite Match Scoring Works:</span>
            </div>
            <p className="leading-relaxed">
              Recipients are ranked objectively using: <strong>Distance (30%)</strong>, <strong>Urgency compatibility (25%)</strong>, <strong>Capacity (20%)</strong>, <strong>Pickup driver availability (15%)</strong>, and <strong>Dietary compatibility (10%)</strong>.
            </p>
          </div>

        </div>
      )}

      {/* Back Button */}
      <div className="flex justify-start">
        <button
          onClick={() => navigate('provider')}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Provider Dashboard</span>
        </button>
      </div>

    </div>
  );
}
