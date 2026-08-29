import React from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Bell,
  CheckCheck,
  AlertTriangle,
  CheckCircle2,
  Recycle,
  Sparkles,
  Info,
  ArrowRight
} from 'lucide-react';

export function NotificationPanel() {
  const {
    isNotificationOpen,
    setIsNotificationOpen,
    notifications,
    markNotificationsRead,
    navigate
  } = useApp();

  if (!isNotificationOpen) return null;

  const iconMap = {
    urgent: { icon: AlertTriangle, color: 'text-amber-600 bg-amber-100' },
    success: { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-100' },
    recovery: { icon: Recycle, color: 'text-rose-600 bg-rose-100' },
    prevention: { icon: Sparkles, color: 'text-purple-600 bg-purple-100' },
    info: { icon: Info, color: 'text-blue-600 bg-blue-100' }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                Activity Feed & Alerts
              </h3>
              <p className="text-xs text-slate-500">
                Live circular ecosystem notifications
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={markNotificationsRead}
              className="p-1.5 text-xs text-slate-500 hover:text-emerald-600 rounded-lg hover:bg-slate-100 flex items-center gap-1 transition"
              title="Mark all as read"
            >
              <CheckCheck className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsNotificationOpen(false)}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notification Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 text-center p-6">
              <Bell className="w-10 h-10 mb-2 opacity-30 stroke-1" />
              <p className="text-sm font-semibold">No new notifications</p>
              <p className="text-xs text-slate-400 mt-1">
                You're all caught up with your ecosystem updates.
              </p>
            </div>
          ) : (
            notifications.map(notif => {
              const config = iconMap[notif.type] || iconMap.info;
              const Icon = config.icon;

              return (
                <div
                  key={notif.id}
                  onClick={() => {
                    if (notif.targetPage) navigate(notif.targetPage);
                    setIsNotificationOpen(false);
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    notif.unread
                      ? 'bg-slate-50 border-emerald-300 shadow-2xs'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${config.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-xs font-bold text-slate-900 truncate">
                          {notif.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">
                          {notif.time}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {notif.message}
                      </p>

                      {notif.targetPage && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 mt-2">
                          <span>View Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <button
            onClick={() => { markNotificationsRead(); setIsNotificationOpen(false); }}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition text-center"
          >
            Mark All Read & Close
          </button>
        </div>

      </div>
    </div>
  );
}
