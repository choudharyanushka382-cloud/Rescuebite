import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DeadlineTimer } from '../components/DeadlineTimer';
import { SegregationCheck } from '../components/SegregationCheck';
import { ClassificationCard } from '../components/ClassificationCard';
import { classifySurplus } from '../utils/classificationLogic';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Recycle,
  ChefHat,
  Package,
  Layers
} from 'lucide-react';

export function AddSurplus() {
  const { createSurplusListing, navigate } = useApp();

  const [step, setStep] = useState(1); // 1: Details, 2: Deadline/Safety, 3: Classification Result

  // Form State with sensible quick defaults for <1 min submission
  const [formData, setFormData] = useState({
    foodName: 'Vegetable Dum Biryani with Raita',
    foodCategory: 'Cooked Meal', // 'Cooked Meal' | 'Packaged Food' | 'Bakery Item' | 'Raw/Organic Waste' | 'Other'
    foodType: 'Veg', // 'Veg' | 'Non-Veg'
    quantityServings: 80,
    quantityKg: 32,
    prepTime: 'Today, 11:30 AM (45 mins ago)',
    storageCondition: 'Properly Stored', // 'Properly Stored' | 'Refrigerated' | 'Room Temperature'
    packaging: 'Covered', // 'Sealed' | 'Covered' | 'Unpacked'
    deadlineHours: 2.5, // 2.5 hours
    minutesRemaining: 150,
    segregationScore: 92,
    isExpired: false
  });

  const [classificationResult, setClassificationResult] = useState(null);

  // Update calculated minutes remaining when deadline or prep condition changes
  const handleHoursChange = (hours) => {
    const mins = Math.round(hours * 60);
    setFormData(prev => ({
      ...prev,
      deadlineHours: hours,
      minutesRemaining: mins
    }));
  };

  const handleComputeClassification = () => {
    const result = classifySurplus({
      foodName: formData.foodName,
      foodCategory: formData.foodCategory,
      foodType: formData.foodType,
      storageCondition: formData.storageCondition,
      packaging: formData.packaging,
      minutesRemaining: formData.minutesRemaining,
      isExpired: formData.isExpired
    });

    setClassificationResult(result);
    setStep(3);
  };

  const handleSubmitFinal = () => {
    createSurplusListing(formData);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              {step === 1 ? 'Step 1 of 3: Food Details' : step === 2 ? 'Step 2 of 3: Safety & Deadline' : 'Step 3 of 3: Smart Classification'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5">
              🍱 Add Surplus Food
            </h1>
          </div>

          <div className="text-right hidden sm:block">
            <span className="text-xs font-bold text-slate-400 block">Fast Flow</span>
            <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              &lt; 1 Minute
            </span>
          </div>
        </div>

        {/* Progress Step Indicator */}
        <div className="grid grid-cols-3 gap-2">
          <div className={`h-2 rounded-full transition-all ${step >= 1 ? 'bg-emerald-600' : 'bg-slate-100'}`}></div>
          <div className={`h-2 rounded-full transition-all ${step >= 2 ? 'bg-emerald-600' : 'bg-slate-100'}`}></div>
          <div className={`h-2 rounded-full transition-all ${step >= 3 ? 'bg-emerald-600' : 'bg-slate-100'}`}></div>
        </div>

        {/* STEP 1: Food Details */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Food Name */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                Food Name / Item Title
              </label>
              <input
                type="text"
                value={formData.foodName}
                onChange={e => setFormData({ ...formData, foodName: e.target.value })}
                placeholder="e.g. Vegetable Dum Biryani with Raita"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-sm font-bold focus:bg-white focus:outline-emerald-600 shadow-2xs"
              />
            </div>

            {/* Food Type: Veg / Non-Veg */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                Dietary Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, foodType: 'Veg' })}
                  className={`p-3.5 rounded-2xl border-2 font-bold text-xs flex items-center justify-center gap-2 transition ${
                    formData.foodType === 'Veg'
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-600"></span>
                  <span>Vegetarian (Veg)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, foodType: 'Non-Veg' })}
                  className={`p-3.5 rounded-2xl border-2 font-bold text-xs flex items-center justify-center gap-2 transition ${
                    formData.foodType === 'Non-Veg'
                      ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-700"></span>
                  <span>Non-Vegetarian (Non-Veg)</span>
                </button>
              </div>
            </div>

            {/* Food Category Selector */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                Food Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'Cooked Meal', emoji: '🍛' },
                  { id: 'Packaged Food', emoji: '📦' },
                  { id: 'Bakery Item', emoji: '🥐' },
                  { id: 'Raw/Organic Waste', emoji: '🥦' },
                  { id: 'Other', emoji: '🥗' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, foodCategory: cat.id })}
                    className={`p-3 rounded-2xl border text-left font-bold text-xs transition flex items-center gap-2 ${
                      formData.foodCategory === cat.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span className="truncate">{cat.id}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity: Servings & Kg */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                  Quantity in Servings
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={formData.quantityServings}
                    onChange={e => setFormData({ ...formData, quantityServings: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-sm font-black focus:bg-white focus:outline-emerald-600"
                  />
                  <span className="absolute right-4 top-3 text-xs font-bold text-slate-400">
                    Servings
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                  Approx. Weight (kg)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    value={formData.quantityKg}
                    onChange={e => setFormData({ ...formData, quantityKg: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-sm font-black focus:bg-white focus:outline-emerald-600"
                  />
                  <span className="absolute right-4 top-3 text-xs font-bold text-slate-400">
                    kg
                  </span>
                </div>
              </div>
            </div>

            {/* Storage Condition & Packaging */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                  Storage Condition
                </label>
                <div className="space-y-1.5">
                  {['Properly Stored', 'Refrigerated', 'Room Temperature'].map(cond => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setFormData({ ...formData, storageCondition: cond })}
                      className={`w-full p-2.5 rounded-xl border text-left text-xs font-bold transition flex items-center justify-between ${
                        formData.storageCondition === cond
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{cond}</span>
                      {formData.storageCondition === cond && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                  Packaging Status
                </label>
                <div className="space-y-1.5">
                  {['Sealed', 'Covered', 'Unpacked'].map(pack => (
                    <button
                      key={pack}
                      type="button"
                      onClick={() => setFormData({ ...formData, packaging: pack })}
                      className={`w-full p-2.5 rounded-xl border text-left text-xs font-bold transition flex items-center justify-between ${
                        formData.packaging === pack
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{pack}</span>
                      {formData.packaging === pack && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Next Button */}
            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="py-3.5 px-8 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 transition flex items-center gap-2"
              >
                <span>Continue to Step 2</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* STEP 2: Safety and Deadline with Countdown Calculation */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                When should this food ideally be collected?
              </h2>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Set the target collection deadline. The system automatically prioritizes nearest drivers as the clock ticks.
              </p>
            </div>

            {/* Collection Deadline Buttons (Presets) */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Within 45 Mins (Urgent)', hours: 0.75, note: '🟡 Prioritizes nearest NGO' },
                { label: 'Within 2 Hours (Optimal)', hours: 2.0, note: '🟢 High compatibility' },
                { label: 'Within 4 Hours (Extended)', hours: 4.0, note: '🟢 Cold chain allowed' }
              ].map(preset => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleHoursChange(preset.hours)}
                  className={`p-3.5 rounded-2xl border-2 text-left transition ${
                    formData.deadlineHours === preset.hours
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 shadow-xs'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <span className="block text-xs font-extrabold">{preset.label}</span>
                  <span className="text-[10px] text-slate-500 mt-1 block font-medium">{preset.note}</span>
                </button>
              ))}
            </div>

            {/* Prominent Live Countdown Timer Widget */}
            <div className="pt-2">
              <DeadlineTimer initialMinutes={formData.minutesRemaining} showHelpText={true} />
            </div>

            {/* If Raw/Organic Waste, show Segregation Check */}
            {formData.foodCategory === 'Raw/Organic Waste' && (
              <div className="pt-2">
                <SegregationCheck
                  onChange={(res) => setFormData(prev => ({ ...prev, segregationScore: res.score }))}
                />
              </div>
            )}

            {/* Quick Demo Pre-set Toggles (To easily test Green vs Yellow vs Red) */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                🧪 Quick Hackathon Scenario Presets:
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleHoursChange(2.5)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-xs font-bold transition"
                >
                  🟢 Test Safe Ready (&gt;2h)
                </button>
                <button
                  type="button"
                  onClick={() => handleHoursChange(0.65)} // ~39 mins
                  className="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold transition"
                >
                  🟡 Test Urgent (&lt;45 mins)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormData(prev => ({
                      ...prev,
                      foodCategory: 'Raw/Organic Waste',
                      foodName: 'Organic Kitchen Prep Trimmings',
                      quantityKg: 50,
                      minutesRemaining: 0,
                      isExpired: true
                    }));
                  }}
                  className="px-3 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold transition"
                >
                  🔴 Test Route to Recovery
                </button>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="py-3 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleComputeClassification}
                className="py-3.5 px-8 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 transition flex items-center gap-2"
              >
                <span>Run Smart Classification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* STEP 3: Classification Result Card */}
        {step === 3 && classificationResult && (
          <div className="space-y-6 animate-in zoom-in-95 duration-200">
            <ClassificationCard
              classification={classificationResult}
              foodItem={formData}
              onPrimaryAction={handleSubmitFinal}
              onSecondaryAction={() => {
                alert('Item marked for Social Discount shelf!');
                handleSubmitFinal();
              }}
            />

            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Change safety or deadline parameters</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
