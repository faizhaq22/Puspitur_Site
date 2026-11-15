import React from 'react';
import { Student } from '../types/student';
import { Translations } from '../i18n/translations';
import { GraduationCap, BookOpen, Users } from 'lucide-react';

interface AcademicProfileBreakdownCardProps {
  students: Student[];
  t: Translations;
  onFilterDegree?: (degree: 'ALL' | 'S2' | 'S3') => void;
  selectedDegree?: string;
}

export const AcademicProfileBreakdownCard: React.FC<AcademicProfileBreakdownCardProps> = ({
  students,
  t,
  onFilterDegree,
  selectedDegree = 'ALL',
}) => {
  const total = students.length;
  const s2Count = students.filter((s) => s.degree === 'S2').length;
  const s3Count = students.filter((s) => s.degree === 'S3').length;
  const s2Percent = total > 0 ? Math.round((s2Count / total) * 100) : 0;
  const s3Percent = total > 0 ? Math.round((s3Count / total) * 100) : 0;

  const maleCount = students.filter((s) => s.gender === 'Laki-laki').length;
  const femaleCount = students.filter((s) => s.gender === 'Perempuan').length;
  const malePercent = total > 0 ? Math.round((maleCount / total) * 100) : 0;
  const femalePercent = total > 0 ? Math.round((femaleCount / total) * 100) : 0;

  // Calculate top majors
  const majorCounts: Record<string, number> = {};
  students.forEach((s) => {
    const major = s.major.trim();
    if (major) {
      majorCounts[major] = (majorCounts[major] || 0) + 1;
    }
  });

  const topMajors = Object.entries(majorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxMajorCount = topMajors.length > 0 ? topMajors[0][1] : 1;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xs transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold font-display text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              {t.academicProfileBreakdown}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.postgraduateDegreeProgram}
            </p>
          </div>
          {selectedDegree !== 'ALL' && onFilterDegree && (
            <button
              onClick={() => onFilterDegree('ALL')}
              className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium cursor-pointer"
            >
              {t.allDegrees}
            </button>
          )}
        </div>

        {/* Degree Progress Bar & Interactive Chips */}
        <div className="space-y-3 mb-6">
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
            <div
              style={{ width: `${s2Percent}%` }}
              className="bg-blue-600 dark:bg-blue-500 transition-all duration-500"
              title={`${t.degreeMasterShort}: ${s2Count} (${s2Percent}%)`}
            />
            <div
              style={{ width: `${s3Percent}%` }}
              className="bg-amber-500 dark:bg-amber-400 transition-all duration-500"
              title={`${t.degreeDoctoralShort}: ${s3Count} (${s3Percent}%)`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onFilterDegree && onFilterDegree('S2')}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                selectedDegree === 'S2'
                  ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/50 ring-1 ring-blue-500'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-blue-700 dark:text-blue-400 mb-1">
                <span>{t.degreeMasterShort}</span>
                <span className="tabular-nums font-bold">{s2Percent}%</span>
              </div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                {s2Count} <span className="text-xs font-normal text-slate-500">{t.studentsUnit}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onFilterDegree && onFilterDegree('S3')}
              className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                selectedDegree === 'S3'
                  ? 'border-amber-500 bg-amber-50/80 dark:bg-amber-950/50 ring-1 ring-amber-500'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">
                <span>{t.degreeDoctoralShort}</span>
                <span className="tabular-nums font-bold">{s3Percent}%</span>
              </div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                {s3Count} <span className="text-xs font-normal text-slate-500">{t.studentsUnit}</span>
              </div>
            </button>
          </div>
        </div>

        {/* Gender Demographics Bar */}
        <div className="mb-6 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 mb-2 font-medium">
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>{t.genderRatioTitle}</span>
            </span>
            <span>
              {t.genderMale}: <strong className="text-slate-900 dark:text-white">{maleCount}</strong> ({malePercent}%) · {t.genderFemale}: <strong className="text-slate-900 dark:text-white">{femaleCount}</strong> ({femalePercent}%)
            </span>
          </div>
          <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex">
            <div
              style={{ width: `${malePercent}%` }}
              className="bg-indigo-600 dark:bg-indigo-500 transition-all duration-500"
            />
            <div
              style={{ width: `${femalePercent}%` }}
              className="bg-rose-500 dark:bg-rose-400 transition-all duration-500"
            />
          </div>
        </div>

        {/* Top Majors Represented */}
        <div>
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>{t.topMajorsTitle}</span>
          </h4>
          <div className="space-y-2">
            {topMajors.length === 0 ? (
              <div className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                {t.emptyResultsTitle}
              </div>
            ) : (
              topMajors.map(([major, count]) => {
                const pct = Math.round((count / maxMajorCount) * 100);
                return (
                  <div key={major} className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                      <span className="truncate pr-2 max-w-[240px] font-medium" title={major}>
                        {major}
                      </span>
                      <span className="font-semibold tabular-nums shrink-0 text-slate-900 dark:text-white">
                        {count} {t.studentsUnit}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full bg-purple-600 dark:bg-purple-500 rounded-full transition-all"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
