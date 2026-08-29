import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle, ShieldCheck, Flame } from 'lucide-react';

export function DeadlineTimer({ initialMinutes = 135, onExpire = null, showHelpText = true }) {
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);

  useEffect(() => {
    setSecondsLeft(initialMinutes * 60);
  }, [initialMinutes]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      if (onExpire) onExpire();
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onExpire) onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft, onExpire]);

  // Format HH:MM:SS
  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const pad = (n) => String(n).padStart(2, '0');
  const formattedTime = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

  // Determine Urgency Colors
  // > 2 hours (120m): Normal Green
  // <= 60m: Urgent Yellow/Amber
  // <= 30m: Critical Red
  const totalMinutes = secondsLeft / 60;

  let theme = {
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    ring: 'ring-emerald-500/20',
    badge: '🟢 Safe Window',
    icon: ShieldCheck,
    alertMsg: 'Food is comfortably within the priority safe redistribution window.'
  };

  if (totalMinutes <= 30) {
    theme = {
      color: 'text-rose-700',
      bg: 'bg-rose-50',
      border: 'border-rose-300',
      ring: 'ring-rose-500/20',
      badge: '🔴 Critical Deadline',
      icon: Flame,
      alertMsg: 'Critical window: Food must be collected immediately or rerouted to organic recovery.'
    };
  } else if (totalMinutes <= 60) {
    theme = {
      color: 'text-amber-700',
      bg: 'bg-amber-50',
      border: 'border-amber-300',
      ring: 'ring-amber-500/20',
      badge: '🟡 Urgent Redistribution',
      icon: AlertTriangle,
      alertMsg: 'Urgent priority: Only 45 minutes remaining. We are prioritizing the nearest available recipient.'
    };
  }

  const Icon = theme.icon;

  return (
    <div className={`p-4 sm:p-5 rounded-2xl border-2 transition-all ${theme.bg} ${theme.border} ring-4 ${theme.ring}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-slate-200 flex items-center justify-center">
            <Icon className={`w-5 h-5 ${theme.color}`} />
          </div>
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Redistribution Window
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-white border ${theme.border} ${theme.color}`}>
                {theme.badge}
              </span>
            </div>
          </div>
        </div>

        {/* Big Countdown Digits */}
        <div className="flex items-center gap-2 font-mono text-2xl sm:text-3xl font-extrabold tracking-tight bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-2xs">
          <Clock className={`w-5 h-5 ${theme.color} animate-pulse`} />
          <span className={theme.color}>{formattedTime}</span>
          <span className="text-xs font-sans font-bold text-slate-400 uppercase tracking-wider -ml-1">
            Left
          </span>
        </div>
      </div>

      {showHelpText && (
        <div className="mt-3.5 pt-3 border-t border-slate-200/60 flex items-start gap-2 text-xs text-slate-600 leading-relaxed font-medium">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>{theme.alertMsg}</span>
        </div>
      )}
    </div>
  );
}
