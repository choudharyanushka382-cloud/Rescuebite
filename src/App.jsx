import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { DemoUserSwitcher } from './components/DemoUserSwitcher';
import { NotificationPanel } from './components/NotificationPanel';
import { DemoScenarioModal } from './components/DemoScenarioModal';

// Pages
import { LandingPage } from './pages/LandingPage';
import { Onboarding } from './pages/Onboarding';
import { ProviderDashboard } from './pages/ProviderDashboard';
import { AddSurplus } from './pages/AddSurplus';
import { Matching } from './pages/Matching';
import { Tracking } from './pages/Tracking';
import { NgoDashboard } from './pages/NgoDashboard';
import { RecoveryDashboard } from './pages/RecoveryDashboard';
import { EventDashboard } from './pages/EventDashboard';
import { ImpactDashboard } from './pages/ImpactDashboard';
import { AuditReports } from './pages/AuditReports';
import { AdminDashboard } from './pages/AdminDashboard';

import { Sparkles, Heart, ShieldCheck, Github } from 'lucide-react';

function MainLayout() {
  const { currentPage, currentRole, navigate } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage />;
      case 'onboarding':
        return <Onboarding />;
      case 'provider':
        return <ProviderDashboard />;
      case 'add-surplus':
        return <AddSurplus />;
      case 'matching':
        return <Matching />;
      case 'tracking':
        return <Tracking />;
      case 'ngo':
        return <NgoDashboard />;
      case 'recovery':
        return <RecoveryDashboard />;
      case 'event':
        return <EventDashboard />;
      case 'impact':
        return <ImpactDashboard />;
      case 'reports':
        return <AuditReports />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <LandingPage />;
    }
  };

  const isPublicPage = currentPage === 'landing' || currentPage === 'onboarding';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Page Content Viewport */}
      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        {/* Sidebar on Dashboard pages */}
        {!isPublicPage && <Sidebar />}

        {/* Main Content Area */}
        <main className={`flex-1 p-4 sm:p-6 lg:p-8 transition-all ${isPublicPage ? 'w-full' : 'max-w-5xl'}`}>
          {renderPage()}
        </main>
      </div>

      {/* 3. Global Modals & Panels */}
      <DemoUserSwitcher />
      <NotificationPanel />
      <DemoScenarioModal />

      {/* 4. Global Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900 tracking-tight flex items-center gap-1">
              Rescue<span className="text-emerald-600">Bite</span>
            </span>
            <span>• From Overproduction to Opportunity</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
            <button onClick={() => navigate('landing')} className="hover:text-emerald-600 transition">Home</button>
            <button onClick={() => navigate('provider', 'provider')} className="hover:text-emerald-600 transition">Food Provider</button>
            <button onClick={() => navigate('ngo', 'ngo')} className="hover:text-emerald-600 transition">NGO Network</button>
            <button onClick={() => navigate('recovery', 'recovery')} className="hover:text-emerald-600 transition">Recovery Desk</button>
            <button onClick={() => navigate('impact')} className="hover:text-emerald-600 transition">Impact & CSR</button>
          </div>

          <div className="text-[11px] text-slate-400">
            Hackathon MVP • Prototype Decision Support
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
