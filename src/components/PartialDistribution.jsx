import React, { useState } from 'react';
import { Sparkles, Users, CheckCircle2, Sliders, ArrowRight, RotateCcw } from 'lucide-react';

export function PartialDistribution({
  totalQuantity = 100,
  recipients = [],
  onConfirmSplit = null
}) {
  // Default split proposal
  const [splits, setSplits] = useState([
    { id: 'ngo_1', name: 'Hope Food Foundation', meals: 45, max: 70, distance: '2.1 km' },
    { id: 'ngo_2', name: 'Community Kitchen Indiranagar', meals: 35, max: 45, distance: '3.4 km' },
    { id: 'ngo_3', name: 'Shelter Support Center', meals: 20, max: 35, distance: '4.5 km' }
  ]);

  const [isEditing, setIsEditing] = useState(false);

  const totalAllocated = splits.reduce((sum, s) => sum + s.meals, 0);
  const matchedPercent = Math.min(100, Math.round((totalAllocated / totalQuantity) * 100));
  const isComplete = totalAllocated === totalQuantity;

  const handleSliderChange = (index, value) => {
    const updated = [...splits];
    updated[index].meals = Math.min(updated[index].max, Math.max(0, parseInt(value, 10) || 0));
    setSplits(updated);
  };

  const handleAccept = () => {
    if (onConfirmSplit) {
      onConfirmSplit({
        totalQuantity,
        splits,
        recipientName: 'Multi-Partner Split (3 NGOs)',
        score: 96
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-300 shadow-md">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
            Intelligent Multi-Recipient Split
          </span>
          <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
            Partial Distribution Optimizer
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Total Surplus: <strong>{totalQuantity} meals</strong> exceeds individual single NGO capacity.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-black">
            {matchedPercent}% Matched {isComplete ? '🎉' : ''}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="my-4">
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
          <div style={{ width: `${(splits[0].meals / totalQuantity) * 100}%` }} className="bg-emerald-600 h-full transition-all"></div>
          <div style={{ width: `${(splits[1].meals / totalQuantity) * 100}%` }} className="bg-teal-500 h-full transition-all"></div>
          <div style={{ width: `${(splits[2].meals / totalQuantity) * 100}%` }} className="bg-blue-500 h-full transition-all"></div>
        </div>
        <div className="flex justify-between text-[11px] text-slate-500 font-semibold mt-1">
          <span>Allocated: {totalAllocated} meals</span>
          <span>Target: {totalQuantity} meals</span>
        </div>
      </div>

      {/* Suggested Split Rows */}
      <div className="space-y-3 my-5">
        {splits.map((item, idx) => (
          <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700 shadow-2xs">
                #{idx + 1}
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  {item.name}
                </h4>
                <p className="text-[11px] text-slate-500">
                  {item.distance} • Max capacity: {item.max} meals
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max={item.max}
                    value={item.meals}
                    onChange={(e) => handleSliderChange(idx, e.target.value)}
                    className="w-24 accent-emerald-600"
                  />
                  <input
                    type="number"
                    min="0"
                    max={item.max}
                    value={item.meals}
                    onChange={(e) => handleSliderChange(idx, e.target.value)}
                    className="w-16 px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-bold text-center"
                  />
                </div>
              ) : (
                <div className="text-right">
                  <span className="text-sm font-black text-emerald-700">
                    {item.meals} meals
                  </span>
                  <span className="block text-[10px] text-slate-400 font-medium">
                    Allocated
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <button
          onClick={() => setIsEditing(prev => !prev)}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>{isEditing ? 'Finish Customizing' : 'Edit Distribution Split'}</span>
        </button>

        <button
          onClick={handleAccept}
          className="w-full sm:w-auto py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition flex items-center justify-center gap-2"
        >
          <span>Accept Suggested Split</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
