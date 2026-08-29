import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2,
  HeartHandshake,
  Recycle,
  Truck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Phone,
  Mail,
  FileCheck
} from 'lucide-react';

export function Onboarding() {
  const { navigate, switchRole, triggerCelebration } = useApp();

  const [selectedRole, setSelectedRole] = useState('provider');
  const [step, setStep] = useState(1);

  // Form State
  const [form, setForm] = useState({
    orgName: 'Green Spoon Restaurant',
    contactName: 'Chef Aarav Sharma',
    email: 'contact@greenspoon.in',
    phone: '+91 98450 12345',
    address: '14 Indiranagar 100ft Road, Bengaluru',
    city: 'Bengaluru',
    pincode: '560038',
    serviceRadiusKm: '10',
    foodCategoryPref: ['Cooked Meal', 'Bakery Item'],
    operatingHours: '11:00 AM - 11:30 PM',
    fssaiNumber: '21523098000142',
    panTaxId: 'AAACR1234F',
    agreedToCompliance: true
  });

  const roles = [
    {
      id: 'provider',
      icon: Building2,
      emoji: '🍽️',
      title: 'Food Provider',
      desc: 'Restaurants, cafes, bakeries, canteens & cloud kitchens reporting surplus food.'
    },
    {
      id: 'ngo',
      icon: HeartHandshake,
      emoji: '🤝',
      title: 'Food Recipient (NGO)',
      desc: 'Shelters, non-profits, orphanages, and community kitchens distributing meals.'
    },
    {
      id: 'recovery',
      icon: Recycle,
      emoji: '♻️',
      title: 'Recovery Partner',
      desc: 'Composting companies, biogas plants, and authorized circular food recyclers.'
    },
    {
      id: 'ngo', // logistics alias
      icon: Truck,
      emoji: '🚚',
      title: 'Logistics Partner',
      desc: 'Courier networks and temperature-regulated urban pickup transport.'
    }
  ];

  const handleNext = () => {
    if (step < 5) {
      setStep(prev => prev + 1);
    } else {
      triggerCelebration();
      switchRole(selectedRole);
      navigate(selectedRole);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const stepTitles = [
    'Choose Organization Role',
    'Organization Details',
    'Location & Service Reach',
    'Verification & Food Safety',
    "You're Ready to Launch!"
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      
      {/* Step Header & Progress Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
        
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
            Step {step} of 5
          </span>
          <span className="text-xs font-bold text-slate-400">
            {stepTitles[step - 1]}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 rounded-full transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          ></div>
        </div>

        {/* STEP 1: Select Role */}
        {step === 1 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                How would you like to use RescueBite?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                Select your primary organization type to customize your workflow and dashboard.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {roles.map(r => {
                const isSelected = selectedRole === r.id;
                return (
                  <div
                    key={r.title}
                    onClick={() => setSelectedRole(r.id)}
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-2xl mb-3 shadow-2xs">
                      {r.emoji}
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {r.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {r.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: Organization Details */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Organization Contact & Details
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Primary point of contact for surplus food handovers and receipts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Organization / Business Name
                </label>
                <input
                  type="text"
                  value={form.orgName}
                  onChange={e => setForm({ ...form, orgName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Primary Contact Person
                </label>
                <input
                  type="text"
                  value={form.contactName}
                  onChange={e => setForm({ ...form, contactName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Direct Phone Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-emerald-600"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Location */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Operating Location & Radius
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Used to compute ultra-fast &lt;25 minute pickup matches.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kitchen / Facility Street Address
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={e => setForm({ ...form, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    PIN / Postal Code
                  </label>
                  <input
                    type="text"
                    value={form.pincode}
                    onChange={e => setForm({ ...form, pincode: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:bg-white focus:outline-emerald-600"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Verification */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Verification & Compliance
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Ensures all organizations meet verified safety and tax standards.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  FSSAI License / Registration No. (or NGO Darpan ID)
                </label>
                <input
                  type="text"
                  value={form.fssaiNumber}
                  onChange={e => setForm({ ...form, fssaiNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-bold focus:bg-white focus:outline-emerald-600"
                />
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900 leading-relaxed font-medium">
                  <p className="font-bold">Automated Verification Enabled</p>
                  <p className="text-emerald-700 mt-0.5">
                    Your license is pre-screened to enable instant redistribution and recovery matching.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Ready */}
        {step === 5 && (
          <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center text-3xl shadow-lg">
              🎉
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">
                Onboarding Complete
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                You're Ready to Launch!
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed font-medium">
                Welcome to RescueBite, <strong>{form.orgName}</strong>. You are now equipped to predict, prevent, redistribute, and recover food surplus with verified community partners.
              </p>
            </div>
          </div>
        )}

        {/* Nav Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div></div>
          )}

          <button
            onClick={handleNext}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-md shadow-emerald-600/20 transition flex items-center gap-2"
          >
            <span>{step === 5 ? 'Open Your Dashboard' : 'Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
