import React from 'react';
import { Eye, Activity } from 'lucide-react';
import { VisitorStats } from '../hooks/useVisitorCount';
import { Translations } from '../i18n/translations';

interface VisitorCounterBadgeProps {
  stats: VisitorStats;
  t: Translations;
  compact?: boolean;
}

export const VisitorCounterBadge: React.FC<VisitorCounterBadgeProps> = ({
  stats,
  t,
  compact = false,
}) => {
  if (compact) {
    return (
      <div
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 font-medium"
        title={`${t.visitorCount}: ${stats.totalVisitors.toLocaleString()} · ${t.visitorsToday}: ${stats.todayVisitors} · ${t.visitorLive}: ${stats.activeNow}`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <Eye className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
        <span className="tabular-nums font-bold font-display text-slate-900 dark:text-white">
          {stats.totalVisitors.toLocaleString()}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-xs">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500 leading-none">
            {t.visitorCount}
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-sm font-bold font-display tracking-tight text-slate-900 dark:text-white tabular-nums">
              {stats.totalVisitors.toLocaleString()}
            </span>
            <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 tabular-nums">
              (+{stats.todayVisitors} {t.visitorsToday.toLowerCase()})
            </span>
          </div>
        </div>
      </div>

      <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />

      <div className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
        <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
        <span>
          <strong className="text-slate-900 dark:text-white font-bold tabular-nums">
            {stats.activeNow}
          </strong>{' '}
          {t.visitorLive.toLowerCase()}
        </span>
      </div>
    </div>
  );
};
