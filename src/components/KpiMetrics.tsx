import React, { useEffect, useState } from 'react';
import { motion, animate, useMotionValue } from 'motion/react';
import { Student } from '../types/student';
import { GraduationCap, Building2, MapPin, Sparkles, Award } from 'lucide-react';
import { Translations } from '../i18n/translations';

interface KpiMetricsProps {
  students: Student[];
  totalBaseStudents: number;
  onFilterDegree?: (degree: 'ALL' | 'S2' | 'S3') => void;
  onFilterCollab?: (collab: 'ALL' | 'YES') => void;
  t: Translations;
}

const AnimatedNumber: React.FC<{ value: number }> = ({ value }) => {
  const motionVal = useMotionValue(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const controls = animate(motionVal, value, {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, motionVal]);

  return <>{display}</>;
};

const cardTransition = {
  duration: 0.22,
  ease: [0.16, 1, 0.3, 1] as const,
};

export const KpiMetrics: React.FC<KpiMetricsProps> = ({
  students,
  totalBaseStudents,
  onFilterDegree,
  onFilterCollab,
  t,
}) => {
  const total = students.length;
  const s3Count = students.filter((s) => s.degree === 'S3').length;
  const s2Count = students.filter((s) => s.degree === 'S2').length;
  const s3Percent = total > 0 ? Math.round((s3Count / total) * 100) : 0;
  const s2Percent = total > 0 ? Math.round((s2Count / total) * 100) : 0;

  const maleCount = students.filter((s) => s.gender === 'Laki-laki').length;
  const femaleCount = students.filter((s) => s.gender === 'Perempuan').length;
  const malePercent = total > 0 ? Math.round((maleCount / total) * 100) : 0;

  const collabCount = students.filter((s) => s.readyToCollaborate).length;
  const collabPercent = total > 0 ? Math.round((collabCount / total) * 100) : 0;

  const uniqueUniversities = new Set(students.map((s) => s.university)).size;
  const uniqueCitiesTurkey = new Set(students.map((s) => s.cityTurkey)).size;
  const uniqueProvincesIdn = new Set(students.map((s) => s.provinceOrigin)).size;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {/* 1. Total Mahasiswa */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...cardTransition, delay: 0 }}
        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-medium">{t.kpiTotalStudents}</span>
          <GraduationCap className="w-4 h-4 text-red-600 dark:text-red-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-slate-900 dark:text-white tabular-nums">
            <AnimatedNumber value={total} />
          </span>
          {total !== totalBaseStudents && (
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              / {totalBaseStudents}
            </span>
          )}
        </div>
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
          <span>{t.genderMale[0]}: {maleCount} ({malePercent}%)</span>
          <span aria-hidden="true">·</span>
          <span>{t.genderFemale[0]}: {femaleCount}</span>
        </div>
      </motion.div>

      {/* 2. Program Doktoral (S3) */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...cardTransition, delay: 0.03 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onFilterDegree && onFilterDegree('S3')}
        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left hover:border-red-400 dark:hover:border-red-500 transition-colors cursor-pointer group"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-medium group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
            {t.kpiDoctoral}
          </span>
          <Award className="w-4 h-4 text-amber-500" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-slate-900 dark:text-white tabular-nums">
            <AnimatedNumber value={s3Count} />
          </span>
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
            <AnimatedNumber value={s3Percent} />%
          </span>
        </div>
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.kpiDoctoralSub}
        </div>
      </motion.button>

      {/* 3. Program Magister (S2) */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...cardTransition, delay: 0.06 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onFilterDegree && onFilterDegree('S2')}
        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left hover:border-red-400 dark:hover:border-red-500 transition-colors cursor-pointer group"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-medium group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
            {t.kpiMaster}
          </span>
          <GraduationCap className="w-4 h-4 text-blue-500" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-slate-900 dark:text-white tabular-nums">
            <AnimatedNumber value={s2Count} />
          </span>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
            <AnimatedNumber value={s2Percent} />%
          </span>
        </div>
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.kpiMasterSub}
        </div>
      </motion.button>

      {/* 4. Universitas di Turki */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...cardTransition, delay: 0.09 }}
        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-medium">{t.kpiUniversities}</span>
          <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-slate-900 dark:text-white tabular-nums">
            <AnimatedNumber value={uniqueUniversities} />
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t.campusesUnit}
          </span>
        </div>
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.kpiUniversitiesSub} ({uniqueCitiesTurkey} {t.citiesUnit})
        </div>
      </motion.div>

      {/* 5. Sebaran Asal Indonesia */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...cardTransition, delay: 0.12 }}
        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-medium">{t.kpiProvinces}</span>
          <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-slate-900 dark:text-white tabular-nums">
            <AnimatedNumber value={uniqueProvincesIdn} />
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t.provincesUnit}
          </span>
        </div>
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.kpiProvincesSub}
        </div>
      </motion.div>

      {/* 6. Terbuka Kolaborasi */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...cardTransition, delay: 0.15 }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onFilterCollab && onFilterCollab('YES')}
        className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left hover:border-emerald-400 dark:hover:border-emerald-500 transition-colors cursor-pointer group"
      >
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
          <span className="text-xs font-medium group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
            {t.kpiCollab}
          </span>
          <Sparkles className="w-4 h-4 text-emerald-500" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-slate-900 dark:text-white tabular-nums">
            <AnimatedNumber value={collabPercent} />%
          </span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
            <AnimatedNumber value={collabCount} /> {t.studentsUnit}
          </span>
        </div>
        <div className="mt-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
          {t.kpiCollabSub}
        </div>
      </motion.button>
    </div>
  );
};
