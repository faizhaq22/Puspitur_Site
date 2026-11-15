import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../../types/student';

import { Translations } from '../../i18n/translations';

interface UniversitiesRankingChartProps {
  students: Student[];
  selectedUniversity: string;
  selectedCity?: string;
  onSelectUniversity: (univ: string) => void;
  t: Translations;
}

export const UniversitiesRankingChart: React.FC<UniversitiesRankingChartProps> = ({
  students,
  selectedUniversity,
  selectedCity = 'ALL',
  onSelectUniversity,
  t,
}) => {
  // Aggregate by university
  const stats: Record<string, { total: number; s2: number; s3: number; city: string }> = {};

  students.forEach((s) => {
    const u = s.university || t.otherUniversity;
    if (!stats[u]) {
      stats[u] = { total: 0, s2: 0, s3: 0, city: s.cityTurkey };
    }
    stats[u].total += 1;
    if (s.degree === 'S3') stats[u].s3 += 1;
    else stats[u].s2 += 1;
  });

  const sortedUnivs = Object.entries(stats)
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, 10);

  const maxCount = sortedUnivs.length > 0 ? sortedUnivs[0][1].total : 1;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold font-display text-slate-900 dark:text-white">
            {t.chartUnivTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.chartUnivSub}
          </p>
        </div>
        {selectedUniversity !== 'ALL' && (
          <button
            type="button"
            onClick={() => onSelectUniversity('ALL')}
            className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium cursor-pointer"
          >
            {t.chartResetFilter}
          </button>
        )}
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {sortedUnivs.map(([univ, data]) => {
            const isSelected = selectedUniversity === univ;
            const isCityMatch = selectedCity !== 'ALL' && data.city === selectedCity;
            const totalWidth = Math.round((data.total / maxCount) * 100);
            const s3Share = data.total > 0 ? Math.round((data.s3 / data.total) * 100) : 0;
            const s2Share = 100 - s3Share;

            return (
              <motion.button
                key={univ}
                layout="position"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ x: 2 }}
                type="button"
                onClick={() => onSelectUniversity(isSelected ? 'ALL' : univ)}
                className={`w-full text-left p-2.5 rounded-lg transition-colors text-xs cursor-pointer ${
                  isSelected
                    ? 'bg-red-50 dark:bg-red-950/40 ring-1 ring-red-400 dark:ring-red-500'
                    : isCityMatch
                    ? 'bg-sky-50/70 dark:bg-sky-950/25 ring-1 ring-sky-200 dark:ring-sky-800/70'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <div className="min-w-0">
                    <span className="font-semibold text-slate-900 dark:text-white truncate block">
                      {univ}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.cityLabel}: {data.city} · S3: {data.s3} · S2: {data.s2}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold font-display text-slate-900 dark:text-white tabular-nums">
                      {data.total}
                    </span>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500 ml-1">
                      {t.studentsUnit}
                    </span>
                  </div>
                </div>

                {/* Stacked Bar (S3 Amber / S2 Blue) */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden flex">
                  <motion.div
                    className="h-full flex rounded-full overflow-hidden"
                    initial={false}
                    animate={{ width: `${totalWidth}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div
                      className="h-full bg-amber-500 hover:opacity-90"
                      style={{ width: `${s3Share}%` }}
                      title={`S3: ${data.s3}`}
                    />
                    <div
                      className="h-full bg-blue-500 hover:opacity-90"
                      style={{ width: `${s2Share}%` }}
                      title={`S2: ${data.s2}`}
                    />
                  </motion.div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            {t.kpiDoctoral}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            {t.kpiMaster}
          </span>
        </div>
        <span>{t.chartClickToFilter}</span>
      </div>
    </div>
  );
};
