import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  ArrowRight,
  TrendingDown,
  ShieldCheck,
  HeartHandshake,
  Recycle,
  PartyPopper,
  Truck,
  Building2,
  Users,
  CheckCircle2,
  Clock,
  Award,
  ChevronRight,
  PlayCircle,
  HelpCircle
} from 'lucide-react';

export function LandingPage() {
  const { navigate, setIsDemoSwitcherOpen, setIsScenarioModalOpen } = useApp();

  // Animated live impact counters
  const [counts, setCounts] = useState({
    meals: 24850,
    wasteKg: 6420,
    recoveredKg: 1850,
    partners: 328
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts(prev => ({
        ...prev,
        meals: prev.meals + Math.floor(Math.random() * 2),
        wasteKg: prev.wasteKg + (Math.random() > 0.6 ? 1 : 0)
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const journeySteps = [
    { icon: '🍽️', title: 'Food Source', desc: 'Kitchen & Event' },
    { icon: '🔮', title: 'Predict', desc: 'AI Demand Forecast' },
    { icon: '🛑', title: 'Prevent', desc: 'Cut Overprep' },
    { icon: '🍱', title: 'Identify', desc: '<1 Min Report' },
    { icon: '🟢', title: 'Classify', desc: 'Safety Decision' },
    { icon: '🤝', title: 'Match', desc: '94% Best NGO' },
    { icon: '🚚', title: 'Redistribute', desc: 'Fast Pickup' },
    { icon: '♻️', title: 'Recover', desc: 'Compost & Biogas' },
    { icon: '📊', title: 'Track', desc: 'Live Telemetry' },
    { icon: '🌱', title: 'Reward', desc: 'CSR Impact Score' }
  ];

  const pillars = [
    {
      icon: '🔮',
      title: 'Predict',
      desc: 'Predict precise food demand by analyzing weather, bookings, and footfall to stop surplus before it begins.'
    },
    {
      icon: '🛑',
      title: 'Prevent',
      desc: 'Optimize kitchen prep quantities dynamically, saving raw material costs and preventing unnecessary overproduction.'
    },
    {
      icon: '🤝',
      title: 'Redistribute',
      desc: 'Instantly connect safe edible meals with verified nearby NGOs and community shelters within critical freshness windows.'
    },
    {
      icon: '♻️',
      title: 'Recover',
      desc: 'Route unavoidable food scraps and expired batches directly to industrial composting and biogas energy facilities.'
    }
  ];

  const joinPersonas = [
    {
      role: 'provider',
      icon: Building2,
      emoji: '🍽️',
      title: 'Food Businesses',
      subtitle: 'Restaurants, hotels, cafes, bakeries, cloud kitchens and canteens.',
      highlight: 'Cut kitchen waste by up to 35% & earn CSR tax audit records.'
    },
    {
      role: 'event',
      icon: PartyPopper,
      emoji: '🎉',
      title: 'Events & Caterers',
      subtitle: 'Weddings, conventions, banquets, festivals and corporate galas.',
      highlight: 'Proactive early matching before events finish.'
    },
    {
      role: 'ngo',
      icon: HeartHandshake,
      emoji: '🤝',
      title: 'NGOs & Shelters',
      subtitle: 'Charities, night shelters, orphanages and community kitchens.',
      highlight: 'Real-time nearby food rescue feeds with capacity matching.'
    },
    {
      role: 'recovery',
      icon: Recycle,
      emoji: '♻️',
      title: 'Recovery Partners',
      subtitle: 'Composting facilities, biogas energy plants and animal feed processors.',
      highlight: 'Quality-segregated organic feedstock collections.'
    },
    {
      role: 'ngo',
      icon: Truck,
      emoji: '🚚',
      title: 'Logistics Partners',
      subtitle: 'EV delivery fleets, volunteer drivers and urban couriers.',
      highlight: 'Automated dispatch with temperature-controlled routing.'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative pt-8 sm:pt-14 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-900 text-xs sm:text-sm font-extrabold shadow-xs">
              <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span>From Overproduction to Opportunity</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.08]">
              Don't Just Manage Food Waste. <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 via-teal-600 to-emerald-800">
                Prevent It.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
              RescueBite helps food businesses predict demand, reduce overproduction, safely redistribute edible surplus, and recover unavoidable food waste.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => navigate('provider', 'provider')}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/30 transition hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>Join as Food Partner</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('ngo', 'ngo')}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-800 font-extrabold text-sm shadow-xs transition hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span>Find Available Food</span>
              </button>

              <button
                onClick={() => setIsDemoSwitcherOpen(true)}
                className="w-full sm:w-auto px-5 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-emerald-400 font-bold text-xs shadow-xs transition flex items-center justify-center gap-1.5"
              >
                <span>Explore Demo Users</span>
              </button>
            </div>

            {/* Quick value proposition guarantee banner */}
            <div className="pt-4 flex items-center justify-center gap-6 text-xs text-slate-500 font-semibold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Report Surplus in &lt;1 Minute
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                FSSAI / CSR Audit Ready
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual Journey 10-Step Interactive Pipeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-md">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              The RescueBite Connected Pipeline
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              One Connected Circular Ecosystem
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
              “I don't need to figure out what to do with extra food. RescueBite tells me the next best action.”
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
            {journeySteps.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center justify-between hover:bg-emerald-50/60 hover:border-emerald-300 transition-all group"
              >
                <div className="text-2xl group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div className="mt-2">
                  <h4 className="text-xs font-extrabold text-slate-900">
                    {step.title}
                  </h4>
                  <span className="text-[10px] text-slate-500 font-medium block">
                    {step.desc}
                  </span>
                </div>
                <span className="text-[9px] font-mono text-slate-400 mt-1">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Live Impact Counters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="p-6 rounded-3xl bg-linear-to-br from-emerald-600 to-emerald-800 text-white shadow-lg">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
              Meals Saved
            </span>
            <div className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
              {counts.meals.toLocaleString()}
            </div>
            <p className="text-xs text-emerald-100 mt-1 font-medium">
              Redistributed to community shelters
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-linear-to-br from-slate-900 to-slate-950 text-white shadow-lg">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Waste Prevented
            </span>
            <div className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
              {counts.wasteKg.toLocaleString()} <span className="text-base font-semibold text-slate-400">kg</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              Saved via demand forecasting
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-linear-to-br from-amber-600 to-amber-700 text-white shadow-lg">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-100">
              Food Recovered
            </span>
            <div className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
              {counts.recoveredKg.toLocaleString()} <span className="text-base font-semibold text-amber-200">kg</span>
            </div>
            <p className="text-xs text-amber-100 mt-1 font-medium">
              Converted to compost & biogas
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md text-slate-900">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Active Partners
            </span>
            <div className="text-3xl sm:text-4xl font-black tracking-tight text-emerald-700 mt-1">
              {counts.partners}
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">
              Restaurants, NGOs & circular fleets
            </p>
          </div>

        </div>
      </section>

      {/* 4. How It Works (Four Pillars) */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
            Intelligent Circular Framework
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
            How RescueBite Works
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-medium">
            Four core pillars designed to eliminate waste at source before escalating to recovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl shadow-2xs">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {pillar.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Sub-framework banner */}
        <div className="mt-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center font-bold text-xs text-emerald-900 flex items-center justify-center gap-3">
          <span>📊 Track</span>
          <span>→</span>
          <span>🌱 Measure</span>
          <span>→</span>
          <span>🏆 Reward Responsible Behavior</span>
        </div>
      </section>

      {/* 5. Who Can Join? */}
      <section id="who-can-join" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
            Ecosystem Network
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
            Who Can Join RescueBite?
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-medium">
            Tailored workflows engineered for each stakeholder in the circular food economy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {joinPersonas.map((persona, idx) => {
            const Icon = persona.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-2xl">
                      {persona.emoji}
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      Verified Partner
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900">
                    {persona.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {persona.subtitle}
                  </p>

                  <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
                    ✨ {persona.highlight}
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => navigate(persona.role, persona.role)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-2xs"
                  >
                    <span>Explore as {persona.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Bottom Banner CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl bg-linear-to-br from-slate-900 via-emerald-950 to-slate-950 text-white text-center relative overflow-hidden shadow-2xl space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-black uppercase tracking-wider">
              Ready to eliminate food waste?
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Start Rescuing Food Today
            </h2>
            <p className="text-slate-300 text-sm sm:text-base font-medium">
              Join hundreds of restaurants, event caterers, and community kitchens creating zero-waste circular cities.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => navigate('onboarding')}
                className="px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-extrabold transition shadow-lg hover:scale-105"
              >
                Join RescueBite (5-Min Onboarding)
              </button>
              <button
                onClick={() => setIsScenarioModalOpen(true)}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition"
              >
                Watch 8 Demo Scenarios
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
