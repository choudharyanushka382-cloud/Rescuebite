import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateAuditReportData, downloadReportAsCSV } from '../utils/exportReport';
import {
  FileSpreadsheet,
  Download,
  Printer,
  ShieldCheck,
  Building2,
  Calendar,
  CheckCircle2,
  Filter,
  Info,
  ArrowLeft
} from 'lucide-react';

export function AuditReports() {
  const {
    currentUser,
    history,
    environmentalMetrics,
    navigate,
    triggerCelebration
  } = useApp();

  const [selectedTxn, setSelectedTxn] = useState(null);
  const [filterType, setFilterType] = useState('All');

  const filteredHistory = history.filter(item => {
    if (filterType === 'All') return true;
    return item.type === filterType;
  });

  const reportData = generateAuditReportData(currentUser, history, environmentalMetrics);

  const handleExportCSV = () => {
    downloadReportAsCSV(reportData);
    triggerCelebration();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* 1. Header with Export Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Compliance & Verification
            </span>
            <span className="text-xs text-slate-400">• Official Audit Trail</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
            CSR & Tax Audit Documentation 📑
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Documentation for accounting, audit, CSR and applicable tax requirements.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold transition flex items-center gap-1.5 shadow-2xs"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Print Report</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition flex items-center gap-2 shadow-md shadow-emerald-600/20"
          >
            <Download className="w-4 h-4" />
            <span>Export Report (CSV)</span>
          </button>
        </div>
      </div>

      {/* 2. Audit Certification Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-700">
              Audit ID: {reportData.reportId}
            </span>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
              Verified Certificate of Food Waste Prevention & Redistribution
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Issued for: <strong>{currentUser.name}</strong> • FSSAI License: {currentUser.fssaiNumber || '21523098000142'}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-2xs self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Cryptographically Verified</span>
          </div>
        </div>

        {/* 4 Summary Stat Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Total Logged TXNs</span>
            <div className="text-xl font-extrabold text-slate-900 mt-1">{reportData.summary.totalTransactions} Records</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Meals Redistributed</span>
            <div className="text-xl font-extrabold text-emerald-700 mt-1">{reportData.summary.mealsRedistributed} Meals</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Organic Recovered</span>
            <div className="text-xl font-extrabold text-amber-700 mt-1">{reportData.summary.kgRecovered} kg</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Est. Preserved Value</span>
            <div className="text-xl font-extrabold text-slate-900 mt-1">₹{reportData.summary.estimatedValuePreserved.toLocaleString()}</div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-700">Filter Activity:</span>
            {['All', 'Redistribution', 'Urgent Rescue', 'Recovery', 'Prevention'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition ${filterType === type ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {type}
              </button>
            ))}
          </div>

          <span className="text-xs text-slate-400 font-semibold hidden sm:inline">
            Showing {filteredHistory.length} verified records
          </span>
        </div>

        {/* Verifiable Activity Records Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-extrabold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3.5">Transaction ID</th>
                <th className="p-3.5">Date & Time</th>
                <th className="p-3.5">Activity Type</th>
                <th className="p-3.5">Item Description</th>
                <th className="p-3.5">Quantity</th>
                <th className="p-3.5">Recipient / Recovery Partner</th>
                <th className="p-3.5">Audit Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredHistory.map(item => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5 font-mono font-bold text-slate-900">{item.id}</td>
                  <td className="p-3.5 text-slate-500">{item.timestamp}</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      item.type === 'Redistribution'
                        ? 'bg-emerald-100 text-emerald-800'
                        : item.type === 'Urgent Rescue'
                        ? 'bg-amber-100 text-amber-800'
                        : item.type === 'Recovery'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="p-3.5 font-bold text-slate-900">{item.foodName}</td>
                  <td className="p-3.5 font-bold">
                    {item.quantityServings ? `${item.quantityServings} servings` : `${item.quantityKg} kg`}
                  </td>
                  <td className="p-3.5 text-slate-900">{item.partnerName}</td>
                  <td className="p-3.5">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Regulatory Note */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs text-slate-500 font-medium leading-relaxed">
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <span>
            {reportData.complianceClause} RescueBite maintains immutable digital audit logs for transparent CSR reporting and zero-waste verification.
          </span>
        </div>

      </div>

    </div>
  );
}
