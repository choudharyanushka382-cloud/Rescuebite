import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ShieldAlert,
  ShieldCheck,
  Building2,
  HeartHandshake,
  Recycle,
  CheckCircle2,
  AlertTriangle,
  Users,
  Search,
  Filter,
  ArrowRight,
  TrendingUp
} from 'lucide-react';

export function AdminDashboard() {
  const {
    surplusItems,
    recipients,
    recoveryPartners,
    mealsRedistributed,
    kgWastePrevented,
    kgRecovered,
    navigate,
    triggerCelebration
  } = useApp();

  const [activeTab, setActiveTab] = useState('verifications'); // 'verifications' | 'requests' | 'safety'

  const [partnerList, setPartnerList] = useState([
    { id: 'p_1', name: 'Green Spoon Restaurant', type: 'Food Provider', fssai: '21523098000142', status: 'Verified', date: '2026-08-01' },
    { id: 'p_2', name: 'Hope Food Foundation', type: 'NGO Recipient', fssai: '11221003000876', status: 'Verified', date: '2026-08-05' },
    { id: 'p_3', name: 'EcoCycle Recovery', type: 'Recovery Partner', fssai: 'BIO-RECOV-2025-99', status: 'Verified', date: '2026-08-10' },
    { id: 'p_4', name: 'Royal Feast Banquet', type: 'Event Caterer', fssai: '21524001009988', status: 'Pending Review', date: '2026-08-25' },
    { id: 'p_5', name: 'City Relief Shelter', type: 'NGO Recipient', fssai: '11221009887711', status: 'Pending Review', date: '2026-08-26' }
  ]);

  const handleVerify = (id) => {
    setPartnerList(prev => prev.map(p => p.id === id ? { ...p, status: 'Verified' } : p));
    triggerCelebration();
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
              Platform Administration
            </span>
            <span className="text-xs text-slate-400">• Trust & Safety Desk</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            Platform Governance Desk 👨‍💼
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Monitor ecosystem verifications, food safety compliance, and circular redistribution telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-xs self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Master Admin Desk</span>
        </div>
      </div>

      {/* 2. Top Statistics Grid (6 key metrics) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 block">Food Providers</span>
          <span className="text-2xl font-black text-slate-900 block mt-0.5">142</span>
          <span className="text-[10px] text-emerald-600 font-bold">98% Verified</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 block">Active NGOs</span>
          <span className="text-2xl font-black text-blue-700 block mt-0.5">{recipients.length + 18}</span>
          <span className="text-[10px] text-slate-500 font-medium">850 meals cap</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 block">Recovery Plants</span>
          <span className="text-2xl font-black text-amber-700 block mt-0.5">{recoveryPartners.length + 6}</span>
          <span className="text-[10px] text-slate-500 font-medium">Biogas & Compost</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 block">Active Requests</span>
          <span className="text-2xl font-black text-purple-700 block mt-0.5">{surplusItems.length}</span>
          <span className="text-[10px] text-purple-600 font-bold">Live in-transit</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 block">Meals Saved</span>
          <span className="text-2xl font-black text-emerald-700 block mt-0.5">{mealsRedistributed}</span>
          <span className="text-[10px] text-emerald-600 font-bold">Total rescued</span>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 block">Waste Recovered</span>
          <span className="text-2xl font-black text-slate-900 block mt-0.5">{kgRecovered} kg</span>
          <span className="text-[10px] text-slate-500 font-medium">Organic circular</span>
        </div>
      </div>

      {/* 3. Main Admin Section with Tabs */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'verifications' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Partner Verifications ({partnerList.filter(p => p.status === 'Pending Review').length} Pending)
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'requests' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Live Surplus Requests ({surplusItems.length})
          </button>
          <button
            onClick={() => setActiveTab('safety')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
              activeTab === 'safety' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Food Safety & Disputes
          </button>
        </div>

        {/* TAB 1: Partner Verifications Table */}
        {activeTab === 'verifications' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                Organization Compliance Screening
              </span>
              <span className="text-xs text-slate-400">
                FSSAI / NGO Darpan verification queue
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Organization Name</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">License / ID</th>
                    <th className="p-3.5">Registered Date</th>
                    <th className="p-3.5">Verification Status</th>
                    <th className="p-3.5">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {partnerList.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="p-3.5 font-bold text-slate-900">{item.name}</td>
                      <td className="p-3.5 text-slate-600">{item.type}</td>
                      <td className="p-3.5 font-mono text-slate-600">{item.fssai}</td>
                      <td className="p-3.5 text-slate-400">{item.date}</td>
                      <td className="p-3.5">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                          item.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="p-3.5">
                        {item.status === 'Pending Review' ? (
                          <button
                            onClick={() => handleVerify(item.id)}
                            className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition shadow-2xs"
                          >
                            Approve Partner
                          </button>
                        ) : (
                          <span className="text-slate-400 text-xs font-semibold">Active</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Live Surplus Requests */}
        {activeTab === 'requests' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase text-[10px] border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Item Title</th>
                    <th className="p-3.5">Provider</th>
                    <th className="p-3.5">Quantity</th>
                    <th className="p-3.5">Classification</th>
                    <th className="p-3.5">Assigned Recipient</th>
                    <th className="p-3.5">Tracking Step</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {surplusItems.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50 transition">
                      <td className="p-3.5 font-bold text-slate-900">{item.foodName}</td>
                      <td className="p-3.5 text-slate-600">{item.providerName}</td>
                      <td className="p-3.5 font-bold">{item.quantityServings ? `${item.quantityServings} servings` : `${item.quantityKg} kg`}</td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                          item.status === 'YELLOW' ? 'bg-amber-100 text-amber-800' : item.status === 'RED' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {item.classificationTitle}
                        </span>
                      </td>
                      <td className="p-3.5 font-semibold text-slate-900">{item.assignedRecipient || 'Searching...'}</td>
                      <td className="p-3.5 font-mono font-bold text-blue-700">Stage {item.trackingStage || 2}/7</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Safety & Dispute Resolution */}
        {activeTab === 'safety' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-900 font-medium leading-relaxed">
                <p className="font-bold">Zero Active Safety Incidents Reported</p>
                <p className="text-emerald-700 mt-0.5">
                  100% of reported surplus passed time-window heuristics and temperature-regulated logistics handovers.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
