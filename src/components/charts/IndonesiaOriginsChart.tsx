import React from 'react';
import { Student } from '../../types/student';
import { Compass } from 'lucide-react';

import { Translations } from '../../i18n/translations';

interface IndonesiaOriginsChartProps {
  students: Student[];
  selectedProvince: string;
  onSelectProvince: (prov: string) => void;
  t: Translations;
}

export const IndonesiaOriginsChart: React.FC<IndonesiaOriginsChartProps> = ({
  students,
  selectedProvince,
  onSelectProvince,
  t,
}) => {
  const provCounts: Record<string, number> = {};

  students.forEach((s) => {
    const p = s.provinceOrigin || t.otherLabel;
    provCounts[p] = (provCounts[p] || 0) + 1;
  });

  const sortedProvinces = Object.entries(provCounts).sort((a, b) => b[1] - a[1]);
  const total = students.length;
  const maxCount = sortedProvinces.length > 0 ? sortedProvinces[0][1] : 1;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            {t.chartProvincesTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.chartProvincesSub}
          </p>
        </div>
        {selectedProvince !== 'ALL' && (
          <button
            onClick={() => onSelectProvince('ALL')}
            className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium cursor-pointer"
          >
            {t.allProvinces}
          </button>
        )}
      </div>

      <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
        {sortedProvinces.map(([prov, count]) => {
          const isSelected = selectedProvince === prov;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          const barWidth = Math.round((count / maxCount) * 100);

          return (
            <button
              key={prov}
              type="button"
              onClick={() => onSelectProvince(isSelected ? 'ALL' : prov)}
              className={`w-full text-left p-2.5 rounded-lg transition-all text-xs cursor-pointer ${
                isSelected
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 ring-1 ring-emerald-500 dark:ring-emerald-600'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-semibold text-slate-900 dark:text-white truncate">
                  {prov}
                </span>
                <div className="flex items-center gap-2 shrink-0 tabular-nums">
                  <span className="font-bold text-slate-900 dark:text-white">{count}</span>
                  <span className="text-slate-400 dark:text-slate-500 text-[11px]">
                    ({pct}%)
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 dark:bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <span>{sortedProvinces.length} {t.showingProvincesCount}</span>
        <span>{t.chartClickToFilter}</span>
      </div>
    </div>
  );
};
