import React from 'react';
import { Student } from '../../types/student';
import { Calendar } from 'lucide-react';

import { Translations } from '../../i18n/translations';

interface IntakeTimelineChartProps {
  students: Student[];
  selectedYear: string;
  onSelectYear: (year: string) => void;
  t: Translations;
}

export const IntakeTimelineChart: React.FC<IntakeTimelineChartProps> = ({
  students,
  selectedYear,
  onSelectYear,
  t,
}) => {
  const baselineYears = ['2017', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];
  const yearStats: Record<string, { total: number; s2: number; s3: number }> = {};

  baselineYears.forEach((y) => {
    yearStats[y] = { total: 0, s2: 0, s3: 0 };
  });

  students.forEach((s) => {
    const yrNum = Number(s.intakeYear);
    if (!Number.isFinite(yrNum) || yrNum < 2005 || yrNum > 2035) return;
    const y = String(yrNum);
    if (!yearStats[y]) {
      yearStats[y] = { total: 0, s2: 0, s3: 0 };
    }
    yearStats[y].total += 1;
    if (s.degree === 'S3') yearStats[y].s3 += 1;
    else yearStats[y].s2 += 1;
  });

  const years = Object.keys(yearStats).sort((a, b) => Number(a) - Number(b));
  const maxYearTotal = Math.max(...Object.values(yearStats).map((v) => v.total), 1);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            {t.chartTimelineTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.chartTimelineSub}
          </p>
        </div>
        {selectedYear !== 'ALL' && (
          <button
            onClick={() => onSelectYear('ALL')}
            className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium cursor-pointer"
          >
            {t.allYears}
          </button>
        )}
      </div>

      {/* Bar Chart Visual */}
      <div className="h-44 pt-4 flex items-end justify-between gap-2 sm:gap-4 px-1">
        {years.map((y) => {
          const data = yearStats[y] || { total: 0, s2: 0, s3: 0 };
          const heightPercent = maxYearTotal > 0 ? (data.total / maxYearTotal) * 100 : 0;
          const s3HeightPercent = data.total > 0 ? (data.s3 / data.total) * 100 : 0;
          const s2HeightPercent = 100 - s3HeightPercent;
          const isSelected = selectedYear === y;

          return (
            <button
              key={y}
              type="button"
              onClick={() => onSelectYear(isSelected ? 'ALL' : y)}
              className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer focus:outline-none"
            >
              {/* Tooltip / number on top */}
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1 tabular-nums transition-transform group-hover:-translate-y-0.5">
                {data.total > 0 ? data.total : ''}
              </span>

              {/* Bar column */}
              <div
                className={`w-full max-w-[36px] rounded-t-md overflow-hidden flex flex-col-reverse transition-all duration-300 ${
                  isSelected
                    ? 'ring-2 ring-blue-500 shadow-md'
                    : 'group-hover:opacity-85'
                }`}
                style={{ height: `${Math.max(heightPercent, 4)}%` }}
              >
                {/* S3 Segment (Amber) */}
                <div
                  className="bg-amber-500 w-full"
                  style={{ height: `${s3HeightPercent}%` }}
                  title={`${y} - S3: ${data.s3}`}
                />
                {/* S2 Segment (Blue) */}
                <div
                  className="bg-blue-600 w-full"
                  style={{ height: `${s2HeightPercent}%` }}
                  title={`${y} - S2: ${data.s2}`}
                />
              </div>

              {/* Year Label */}
              <span
                className={`text-[11px] mt-2 font-medium transition-colors ${
                  isSelected
                    ? 'text-blue-600 dark:text-blue-400 font-bold'
                    : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white'
                }`}
              >
                {y}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-blue-600" />
            {t.kpiMaster}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-amber-500" />
            {t.kpiDoctoral}
          </span>
        </div>
        <span>{t.chartClickToFilter}</span>
      </div>
    </div>
  );
};
