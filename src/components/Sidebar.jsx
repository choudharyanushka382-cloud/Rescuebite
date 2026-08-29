import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  TrendingUp,
  PlusCircle,
  Clock,
  HeartHandshake,
  Recycle,
  PartyPopper,
  BarChart3,
  FileSpreadsheet,
  ShieldAlert,
  RotateCcw,
  Sparkles,
  MapPin,
  Truck
} from 'lucide-react';

export function Sidebar() {
  const {
    currentPage,
    currentRole,
    currentUser,
    currentTierInfo,
    navigate,
    resetDemoData,
    setIsDemoSwitcherOpen
  } = useApp();

  // Role-specific navigation items
  const navByRole = {
    provider: [
      { id: 'provider', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'add-surplus', label: 'Add Surplus', icon: PlusCircle, badge: 'Fast' },
      { id: 'matching', label: 'Match Recipient', icon: HeartHandshake },
      { id: 'tracking', label: 'Live Tracking', icon: Truck },
      { id: 'impact', label: 'Impact & Score', icon: BarChart3 },
      { id: 'reports', label: 'CSR & Tax Audit', icon: FileSpreadsheet }
    ],
    ngo: [
      { id: 'ngo', label: 'Available Food', icon: LayoutDashboard, badge: 'Live' },
      { id: 'tracking', label: 'Pickup Tracking', icon: Truck },
      { id: 'impact', label: 'Rescue Impact', icon: BarChart3 },
      { id: 'reports', label: 'Audit Records', icon: FileSpreadsheet }
    ],
    recovery: [
      { id: 'recovery', label: 'Recovery Requests', icon: Recycle, badge: 'Active' },
      { id: 'tracking', label: 'Collection Fleet', icon: Truck },
      { id: 'impact', label: 'Circular Value', icon: BarChart3 },
      { id: 'reports', label: 'Compliance Reports', icon: FileSpreadsheet }
    ],
    event: [
      { id: 'event', label: 'Event Surplus Monitor', icon: PartyPopper, badge: 'Monitor' },
      { id: 'add-surplus', label: 'Report Surplus', icon: PlusCircle },
      { id: 'matching', label: 'Early Matching', icon: HeartHandshake },
      { id: 'tracking', label: 'Live Tracking', icon: Truck },
      { id: 'impact', label: 'Event Impact', icon: BarChart3 }
    ],
    admin: [
      { id: 'admin', label: 'Platform Governance', icon: ShieldAlert, badge: 'Master' },
      { id: 'provider', label: 'Provider View', icon: LayoutDashboard },
      { id: 'ngo', label: 'NGO Network', icon: HeartHandshake },
      { id: 'recovery', label: 'Recovery Desk', icon: Recycle },
      { id: 'impact', label: 'Ecosystem Analytics', icon: BarChart3 },
      { id: 'reports', label: 'Global Audit Export', icon: FileSpreadsheet }
    ]
  };

  const navItems = navByRole[currentRole] || navByRole.provider;

  return (
    <aside className="w-64 shrink-0 hidden md:flex flex-col justify-between bg-white border-r border-slate-200 min-h-[calc(100vh-4.5rem)] p-4 shadow-xs">
      <div>
        {/* Organization Card Header */}
        <div className="p-3.5 mb-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-2xl shadow-2xs">
              {currentUser.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-slate-900 truncate leading-tight">
                {currentUser.name}
              </h3>
              <p className="text-[11px] font-medium text-emerald-700 truncate flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                {currentUser.roleLabel}
              </p>
            </div>
          </div>

          {/* Quick switcher trigger */}
          <button
            onClick={() => setIsDemoSwitcherOpen(true)}
            className="w-full mt-3 py-1 px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-600 flex items-center justify-center gap-1.5 transition"
          >
            <span>Change Organization</span>
          </button>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Role Workspace
          </div>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                    isActive ? 'bg-emerald-700 text-emerald-100' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Mini Meter: Impact Score */}
      <div className="pt-4 border-t border-slate-100 space-y-3">
        <div
          onClick={() => navigate('impact')}
          className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200/80 hover:bg-emerald-100/80 transition cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-bold text-emerald-900 flex items-center gap-1">
              <span>{currentTierInfo.icon}</span>
              <span>{currentTierInfo.tier}</span>
            </span>
            <span className="font-extrabold text-emerald-700">
              {currentUser.impactScore || 780} pts
            </span>
          </div>

          <div className="w-full h-1.5 bg-emerald-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all duration-500"
              style={{ width: `${currentTierInfo.progressPercent}%` }}
            ></div>
          </div>

          <p className="text-[10px] text-emerald-800 mt-1.5 text-center font-medium">
            {currentTierInfo.pointsToNext > 0
              ? `${currentTierInfo.pointsToNext} pts to ${currentTierInfo.nextTier?.tier}`
              : 'Max Tier Achieved 🎉'}
          </p>
        </div>

        {/* Demo reset button */}
        <button
          onClick={resetDemoData}
          className="w-full flex items-center justify-center gap-1.5 py-2 text-[11px] font-semibold text-slate-400 hover:text-rose-600 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>
    </aside>
  );
}
