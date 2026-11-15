import React from 'react';
import { Student } from '../../types/student';
import { Sparkles, Hash } from 'lucide-react';

import { Translations } from '../../i18n/translations';

interface ResearchKeywordsCloudProps {
  students: Student[];
  selectedKeyword: string;
  onSelectKeyword: (kw: string) => void;
  t: Translations;
}

export const ResearchKeywordsCloud: React.FC<ResearchKeywordsCloudProps> = ({
  students,
  selectedKeyword,
  onSelectKeyword,
  t,
}) => {
  // Aggregate keyword occurrences
  const kwCounts: Record<string, number> = {};

  students.forEach((s) => {
    s.keywords.forEach((k) => {
      const clean = k.trim();
      if (clean.length > 2) {
        kwCounts[clean] = (kwCounts[clean] || 0) + 1;
      }
    });
  });

  const topKeywords = Object.entries(kwCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 28);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-base font-semibold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            {t.chartKeywordsTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.chartKeywordsSub}
          </p>
        </div>
        {selectedKeyword && (
          <button
            onClick={() => onSelectKeyword('')}
            className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium cursor-pointer"
          >
            {t.clearKeyword}
          </button>
        )}
      </div>

      {/* Interactive Tag Grid */}
      <div className="flex flex-wrap gap-2 pt-2">
        {topKeywords.map(([kw, count]) => {
          const isSelected = selectedKeyword.toLowerCase() === kw.toLowerCase();

          return (
            <button
              key={kw}
              type="button"
              onClick={() => onSelectKeyword(isSelected ? '' : kw)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-600 text-amber-900 dark:text-amber-200 shadow-sm ring-1 ring-amber-400'
                  : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-300'
              }`}
            >
              <Hash className="w-3 h-3 text-slate-400 dark:text-slate-500" />
              <span>{kw}</span>
              <span
                className={`ml-1 text-[10px] font-bold px-1.5 py-0.5 rounded tabular-nums ${
                  isSelected
                    ? 'bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-100'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <span>{topKeywords.length} {t.showingKeywordsCount}</span>
        <span>{t.chartClickToFilter}</span>
      </div>
    </div>
  );
};
