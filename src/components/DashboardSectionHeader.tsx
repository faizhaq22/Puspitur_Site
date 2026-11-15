import React from 'react';

interface DashboardSectionHeaderProps {
  number?: number;
  title: string;
  description: string;
  badgeText: string;
  accentColor: 'red' | 'blue' | 'purple' | 'emerald' | 'amber' | 'slate';
  id?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const DashboardSectionHeader: React.FC<DashboardSectionHeaderProps> = ({
  number,
  title,
  description,
  badgeText,
  accentColor,
  id,
  icon,
  action,
}) => {
  const colorMap = {
    red: {
      surface:
        'bg-gradient-to-r from-red-50/90 via-rose-50/40 to-white dark:from-red-950/55 dark:via-slate-900/95 dark:to-slate-900 border-red-200/80 dark:border-red-900/60',
      topLine: 'from-red-500/75 via-rose-400/30 to-transparent dark:from-red-400/70 dark:via-rose-500/20',
      glow: 'bg-red-500/10 dark:bg-red-500/15',
      num: 'bg-red-600 text-white dark:bg-red-500/20 dark:text-red-300 border border-red-700/20 dark:border-red-500/40',
      kicker: 'text-red-700 dark:text-red-300',
    },
    blue: {
      surface:
        'bg-gradient-to-r from-sky-50/90 via-blue-50/40 to-white dark:from-blue-950/55 dark:via-slate-900/95 dark:to-slate-900 border-blue-200/80 dark:border-blue-900/60',
      topLine: 'from-blue-500/75 via-sky-400/30 to-transparent dark:from-blue-400/70 dark:via-sky-500/20',
      glow: 'bg-blue-500/10 dark:bg-blue-500/15',
      num: 'bg-blue-600 text-white dark:bg-blue-500/20 dark:text-blue-300 border border-blue-700/20 dark:border-blue-500/40',
      kicker: 'text-blue-700 dark:text-blue-300',
    },
    purple: {
      surface:
        'bg-gradient-to-r from-violet-50/90 via-purple-50/40 to-white dark:from-purple-950/50 dark:via-slate-900/95 dark:to-slate-900 border-purple-200/80 dark:border-purple-900/60',
      topLine: 'from-purple-500/75 via-violet-400/30 to-transparent dark:from-purple-400/70 dark:via-violet-500/20',
      glow: 'bg-purple-500/10 dark:bg-purple-500/15',
      num: 'bg-purple-600 text-white dark:bg-purple-500/20 dark:text-purple-300 border border-purple-700/20 dark:border-purple-500/40',
      kicker: 'text-purple-700 dark:text-purple-300',
    },
    emerald: {
      surface:
        'bg-gradient-to-r from-emerald-50/90 via-teal-50/40 to-white dark:from-emerald-950/50 dark:via-slate-900/95 dark:to-slate-900 border-emerald-200/80 dark:border-emerald-900/60',
      topLine: 'from-emerald-500/75 via-teal-400/30 to-transparent dark:from-emerald-400/70 dark:via-teal-500/20',
      glow: 'bg-emerald-500/10 dark:bg-emerald-500/15',
      num: 'bg-emerald-600 text-white dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-700/20 dark:border-emerald-500/40',
      kicker: 'text-emerald-700 dark:text-emerald-300',
    },
    amber: {
      surface:
        'bg-gradient-to-r from-amber-50/90 via-orange-50/35 to-white dark:from-amber-950/45 dark:via-slate-900/95 dark:to-slate-900 border-amber-200/80 dark:border-amber-900/60',
      topLine: 'from-amber-500/75 via-orange-400/30 to-transparent dark:from-amber-400/70 dark:via-orange-500/20',
      glow: 'bg-amber-500/10 dark:bg-amber-500/15',
      num: 'bg-amber-600 text-white dark:bg-amber-500/20 dark:text-amber-300 border border-amber-700/20 dark:border-amber-500/40',
      kicker: 'text-amber-700 dark:text-amber-300',
    },
    slate: {
      surface:
        'bg-gradient-to-r from-slate-100/90 via-slate-50/70 to-white dark:from-slate-800/80 dark:via-slate-900/95 dark:to-slate-900 border-slate-200 dark:border-slate-800',
      topLine: 'from-slate-400/60 via-slate-300/20 to-transparent dark:from-slate-500/50 dark:via-slate-600/20',
      glow: 'bg-slate-400/10 dark:bg-slate-400/10',
      num: 'bg-slate-800 text-white dark:bg-slate-700 dark:text-slate-100 border border-slate-700/20 dark:border-slate-600',
      kicker: 'text-slate-600 dark:text-slate-300',
    },
  };

  const style = colorMap[accentColor];
  const formattedNumber = number !== undefined ? String(number).padStart(2, '0') : null;

  return (
    <div
      id={id}
      className={`scroll-mt-24 relative overflow-hidden rounded-2xl border ${style.surface} p-5 sm:p-6 transition-colors`}
    >
      {/* Top gradient accent hairline */}
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${style.topLine}`} />

      {/* Subtle atmospheric corner wash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none -top-12 -right-12 absolute w-48 h-48 rounded-full blur-2xl ${style.glow}`}
      />

      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
          {formattedNumber && (
            <div
              className={`w-10 h-10 rounded-xl ${style.num} flex items-center justify-center font-bold font-display text-sm tabular-nums shrink-0 shadow-2xs`}
            >
              {formattedNumber}
            </div>
          )}

          <div className="min-w-0">
            <div className={`flex items-center gap-2 text-xs font-semibold ${style.kicker} mb-1`}>
              {icon && <span className="shrink-0">{icon}</span>}
              <span>{badgeText}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-50 text-balance">
              {title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {action && <div className="shrink-0 self-start sm:self-center">{action}</div>}
      </div>
    </div>
  );
};
