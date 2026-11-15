import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types/student';
import { Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';

import { Translations, translateCluster } from '../i18n/translations';
import { ResearchTooltip } from './ResearchTooltip';

interface ResearchMatrixViewProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
  t: Translations;
}

export const ResearchMatrixView: React.FC<ResearchMatrixViewProps> = ({
  students,
  onSelectStudent,
  t,
}) => {
  const [filterCollabOnly, setFilterCollabOnly] = useState<boolean>(true);
  const [selectedCluster, setSelectedCluster] = useState<string>('ALL');

  const clusters = [
    'ALL',
    'Teknik dan Rekayasa',
    'Ekonomi dan Bisnis',
    'Ilmu Sosial dan Politik',
    'Ilmu Komputer / AI / Data Science',
    'Pendidikan',
    'Hukum',
    'Ilmu Agama / Studi Islam',
    'Sains dan Matematika',
    'Pertanian dan Pangan',
    'Seni, Desain, dan Humaniora',
    'Kesehatan dan Kedokteran',
  ];

  const filtered = students.filter((s) => {
    if (filterCollabOnly && !s.readyToCollaborate) return false;
    if (selectedCluster !== 'ALL' && s.disciplineCluster !== selectedCluster) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Stylized Dual-Theme Section Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-50/95 via-teal-50/45 to-white dark:from-emerald-950/55 dark:via-slate-900 dark:to-slate-900 border border-emerald-200/80 dark:border-emerald-900/60 rounded-2xl p-5 sm:p-6 transition-colors">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-500/75 via-teal-400/30 to-transparent dark:from-emerald-400/70 dark:via-teal-500/20" />
        <div
          aria-hidden="true"
          className="pointer-events-none -top-12 -right-12 absolute w-52 h-52 rounded-full blur-2xl bg-emerald-500/10 dark:bg-emerald-500/15"
        />
        <div className="relative max-w-3xl">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-1">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{t.academicCollaborationNetwork}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {t.researchBannerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {t.researchBannerDesc}
          </p>
        </div>
      </div>

      {/* Control bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors">
        {/* Cluster buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {clusters.map((cl) => (
            <button
              key={cl}
              type="button"
              onClick={() => setSelectedCluster(cl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCluster === cl
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cl === 'ALL' ? t.allClusters : translateCluster(cl, t)}
            </button>
          ))}
        </div>

        {/* Toggle ready to collaborate */}
        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300 shrink-0">
          <input
            type="checkbox"
            checked={filterCollabOnly}
            onChange={(e) => setFilterCollabOnly(e.target.checked)}
            className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          <span>{t.researchCollabOnly} ({students.filter((s) => s.readyToCollaborate).length})</span>
        </label>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center transition-colors">
          <Sparkles className="w-7 h-7 text-slate-300 dark:text-slate-600 mx-auto mb-2.5" />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
            {t.emptyResultsTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            {t.emptyResultsDesc}
          </p>
        </div>
      ) : (
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
        {filtered.map((s) => (
          <motion.div
            key={s.id}
            layout="position"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onSelectStudent(s)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 rounded-xl p-4 transition-colors hover:shadow-md cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        s.degree === 'S3'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      }`}
                    >
                      {s.degree}
                    </span>
                    <ResearchTooltip student={s} t={t}>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors cursor-help hover:underline underline-offset-2">
                        {s.name}
                      </h3>
                    </ResearchTooltip>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {s.university}
                  </p>
                </div>

                {s.readyToCollaborate && (
                  <span
                    className="p-1 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shrink-0"
                    title={t.tooltipReadyCollab}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}
              </div>

              {/* Research Focus Box */}
              <div className="p-2.5 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 text-xs text-slate-800 dark:text-slate-200 mt-2">
                <span className="font-semibold text-emerald-800 dark:text-emerald-300 block mb-0.5 text-[11px] uppercase tracking-wider">
                  {t.researchFocusTitle}
                </span>
                <p className="line-clamp-2 leading-relaxed">
                  {s.researchFocus || s.major}
                </p>
              </div>

              {/* Keywords */}
              {s.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {s.keywords.slice(0, 3).map((kw, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {kw}
                    </span>
                  ))}
                  {s.keywords.length > 3 && (
                    <span className="text-[10px] px-1 py-0.5 text-slate-400">
                      +{s.keywords.length - 3} {t.otherKeywordsCount}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{s.cityTurkey}, Türkiye</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                {t.researchOpenContact}
                <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
              </span>
            </div>
          </motion.div>
        ))}
        </AnimatePresence>
      </motion.div>
      )}
    </div>
  );
};
