import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  Bell,
  UserCheck,
  Menu,
  X,
  PlayCircle,
  RotateCcw,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';

export function Navbar() {
  const {
    currentPage,
    currentRole,
    currentUser,
    unreadNotifCount,
    setIsDemoSwitcherOpen,
    setIsNotificationOpen,
    setIsScenarioModalOpen,
    navigate,
    resetDemoData
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Role display metadata
  const roleBadges = {
    provider: { label: 'Food Provider', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    ngo: { label: 'NGO / Recipient', color: 'bg-blue-100 text-blue-800 border-blue-300' },
    recovery: { label: 'Recovery Partner', color: 'bg-amber-100 text-amber-800 border-amber-300' },
    event: { label: 'Event Caterer', color: 'bg-purple-100 text-purple-800 border-purple-300' },
    admin: { label: 'Admin Desk', color: 'bg-slate-800 text-white border-slate-700' }
  };

  const currentBadge = roleBadges[currentRole] || roleBadges.provider;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('landing')}
              className="flex items-center gap-2.5 group focus:outline-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-600 to-emerald-800 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  <path d="M2 12h20" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </div>
              <div className="text-left">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
                  Rescue<span className="text-emerald-600">Bite</span>
                </span>
                <span className="hidden sm:block text-[11px] font-medium text-slate-500 tracking-wider uppercase -mt-1">
                  Circular Food Platform
                </span>
              </div>
            </button>

            {/* Current Active Role Badge */}
            {currentPage !== 'landing' && (
              <div className="hidden md:flex items-center gap-2 pl-4 border-l border-slate-200">
                <span className="text-xs text-slate-400 font-medium">Active Portal:</span>
                <button
                  onClick={() => setIsDemoSwitcherOpen(true)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all hover:opacity-90 ${currentBadge.color}`}
                >
                  <span>{currentUser.avatar}</span>
                  <span>{currentUser.name}</span>
                  <ChevronDown className="w-3 h-3 ml-0.5 opacity-60" />
                </button>
              </div>
            )}
          </div>

          {/* Center Navigation Links (Public / Contextual) */}
          <nav className="hidden lg:flex items-center gap-1">
            {currentPage === 'landing' ? (
              <>
                <button onClick={() => navigate('landing')} className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">
                  Home
                </button>
                <a href="#how-it-works" className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">
                  How It Works
                </a>
                <button onClick={() => navigate('ngo', 'ngo')} className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">
                  Find Food
                </button>
                <button onClick={() => navigate('impact')} className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">
                  Impact
                </button>
                <a href="#who-can-join" className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition">
                  Join RescueBite
                </a>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate('provider', 'provider')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${currentRole === 'provider' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  🍽️ Food Provider
                </button>
                <button
                  onClick={() => navigate('ngo', 'ngo')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${currentRole === 'ngo' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  🤝 NGO Hub
                </button>
                <button
                  onClick={() => navigate('recovery', 'recovery')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${currentRole === 'recovery' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  ♻️ Recovery Partner
                </button>
                <button
                  onClick={() => navigate('event', 'event')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${currentRole === 'event' ? 'bg-purple-50 text-purple-700 border border-purple-200' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  🎉 Event Caterer
                </button>
              </div>
            )}
          </nav>

          {/* Right Action Bar: Demo Switcher + Scenarios + Notifs + CTA */}
          <div className="flex items-center gap-2.5">
            
            {/* Guided Scenarios Button */}
            <button
              onClick={() => setIsScenarioModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition shadow-2xs"
              title="Open guided demo scenarios for hackathon presentation"
            >
              <PlayCircle className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span className="hidden sm:inline">Demo Scenarios</span>
            </button>

            {/* Switch Demo Role Modal Trigger */}
            <button
              onClick={() => setIsDemoSwitcherOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition shadow-2xs"
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Switch User</span>
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setIsNotificationOpen(prev => !prev)}
              className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition focus:outline-hidden"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                  {unreadNotifCount}
                </span>
              )}
            </button>

            {/* Primary Action Button */}
            {currentPage === 'landing' ? (
              <button
                onClick={() => navigate('onboarding')}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Join RescueBite</span>
              </button>
            ) : (
              <button
                onClick={() => navigate('add-surplus')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>+ Add Surplus</span>
              </button>
            )}

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200 bg-white/95 space-y-2 animate-in fade-in duration-150">
            <div className="px-2 pb-2 text-xs font-bold uppercase text-slate-400 tracking-wider">
              Navigation
            </div>
            <button
              onClick={() => { navigate('landing'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              🏠 Home
            </button>
            <button
              onClick={() => { navigate('provider', 'provider'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg flex items-center justify-between"
            >
              <span>🍽️ Food Provider Portal</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">Green Spoon</span>
            </button>
            <button
              onClick={() => { navigate('ngo', 'ngo'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg flex items-center justify-between"
            >
              <span>🤝 NGO Food Rescue Hub</span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Hope Food</span>
            </button>
            <button
              onClick={() => { navigate('recovery', 'recovery'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg flex items-center justify-between"
            >
              <span>♻️ Recovery & Composting</span>
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">EcoCycle</span>
            </button>
            <button
              onClick={() => { navigate('event', 'event'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg flex items-center justify-between"
            >
              <span>🎉 Event & Wedding Mode</span>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">Grand Celebration</span>
            </button>
            <button
              onClick={() => { navigate('admin', 'admin'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              👨‍💼 Platform Governance Admin
            </button>
            <button
              onClick={() => { navigate('impact'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              📊 Ecosystem Impact Analytics
            </button>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-3">
              <button
                onClick={() => { resetDemoData(); setMobileMenuOpen(false); }}
                className="text-xs font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
              </button>
              <button
                onClick={() => { setIsScenarioModalOpen(true); setMobileMenuOpen(false); }}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 flex items-center gap-1"
              >
                <PlayCircle className="w-3.5 h-3.5" /> Scenarios
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
