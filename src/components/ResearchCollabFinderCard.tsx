import React, { useState } from 'react';
import { Student } from '../types/student';
import { Translations, translateCluster } from '../i18n/translations';
import { Users, Mail, QrCode, ArrowRight } from 'lucide-react';
import { ResearchTooltip } from './ResearchTooltip';

interface ResearchCollabFinderCardProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
  onOpenDirectoryWithCluster: (cluster: string) => void;
  t: Translations;
}

export const ResearchCollabFinderCard: React.FC<ResearchCollabFinderCardProps> = ({
  students,
  onSelectStudent,
  onOpenDirectoryWithCluster,
  t,
}) => {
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

  const [activeCluster, setActiveCluster] = useState<string>('Teknik dan Rekayasa');

  // Filter students by activeCluster and readyToCollaborate
  const collabStudents = students.filter((s) => s.readyToCollaborate);
  const matchedStudents = activeCluster === 'ALL'
    ? collabStudents
    : collabStudents.filter((s) => s.disciplineCluster === activeCluster);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-semibold font-display text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              {t.peerNetworkTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.peerNetworkDesc}
            </p>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shrink-0">
            {collabStudents.length} {t.readyToPartner}
          </span>
        </div>

        {/* Discipline Cluster Pill Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 scrollbar-none">
          {clusters.map((c) => {
            const countInCluster = c === 'ALL'
              ? collabStudents.length
              : collabStudents.filter((s) => s.disciplineCluster === c).length;

            return (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCluster(c)}
                className={`px-2.5 py-1 text-xs rounded-lg whitespace-nowrap transition-all font-medium cursor-pointer shrink-0 ${
                  activeCluster === c
                    ? 'bg-emerald-700 text-white font-bold shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {c === 'ALL' ? t.allClusters : translateCluster(c, t)} ({countInCluster})
              </button>
            );
          })}
        </div>

        {/* Matched Scholars Grid (Up to 4 displayed) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {matchedStudents.slice(0, 4).map((s) => (
            <div
              key={s.id}
              className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-1.5 mb-1">
                  <ResearchTooltip student={s} t={t}>
                    <h4
                      onClick={() => onSelectStudent(s)}
                      className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate cursor-pointer hover:underline"
                    >
                      {s.name}
                    </h4>
                  </ResearchTooltip>
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                      s.degree === 'S3'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                    }`}
                  >
                    {s.degree}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                  {s.major}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {s.university} ({s.cityTurkey})
                </p>
              </div>

              {/* Action buttons on scholar card */}
              <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  {s.email && (
                    <a
                      href={`mailto:${s.email}`}
                      title={t.modalBtnEmail}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200 hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950/60 dark:hover:text-red-300 transition-colors font-medium text-[10px]"
                    >
                      <Mail className="w-3 h-3 shrink-0" />
                      <span>{t.modalBtnEmail}</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStudent(s)}
                  className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer text-[10px]"
                >
                  <QrCode className="w-3 h-3 mr-0.5" />
                  <span>{t.btnDetail}</span>
                </button>
              </div>
            </div>
          ))}

          {matchedStudents.length === 0 && (
            <div className="col-span-2 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
              {t.emptyResultsTitle}
            </div>
          )}
        </div>
      </div>

      {/* Footer link to view full directory filtered by this cluster */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          {matchedStudents.length} {t.researchersUnit} {t.readyToPartner}
        </span>
        <button
          type="button"
          onClick={() => onOpenDirectoryWithCluster(activeCluster)}
          className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
        >
          <span>{t.tabDirectory}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
