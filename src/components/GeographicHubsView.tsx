import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types/student';
import { MapPin, Building2, ChevronRight } from 'lucide-react';

import { Translations } from '../i18n/translations';

interface GeographicHubsViewProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
  t: Translations;
}

export const GeographicHubsView: React.FC<GeographicHubsViewProps> = ({
  students,
  onSelectStudent,
  t,
}) => {
  const [selectedCity, setSelectedCity] = useState<string>('ALL');

  // Group by Turkey City
  const cityGroups: Record<
    string,
    {
      students: Student[];
      universities: Set<string>;
      s3: number;
      s2: number;
    }
  > = {};

  students.forEach((s) => {
    const c = s.cityTurkey || t.otherLabel;
    if (!cityGroups[c]) {
      cityGroups[c] = { students: [], universities: new Set(), s3: 0, s2: 0 };
    }
    cityGroups[c].students.push(s);
    if (s.university) cityGroups[c].universities.add(s.university);
    if (s.degree === 'S3') cityGroups[c].s3 += 1;
    else cityGroups[c].s2 += 1;
  });

  const sortedCities = Object.entries(cityGroups).sort(
    (a, b) => b[1].students.length - a[1].students.length
  );

  const activeCityData =
    selectedCity !== 'ALL' && cityGroups[selectedCity]
      ? cityGroups[selectedCity]
      : null;

  return (
    <div className="space-y-6">
      {/* Stylized Dual-Theme Section Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-sky-50/95 via-blue-50/45 to-white dark:from-blue-950/60 dark:via-slate-900 dark:to-slate-900 border border-blue-200/80 dark:border-blue-900/60 rounded-2xl p-5 sm:p-6 transition-colors">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500/75 via-sky-400/30 to-transparent dark:from-blue-400/70 dark:via-sky-500/20" />
        <div
          aria-hidden="true"
          className="pointer-events-none -top-12 -right-12 absolute w-52 h-52 rounded-full blur-2xl bg-blue-500/10 dark:bg-blue-500/15"
        />
        <div className="relative max-w-3xl">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{t.geoEyebrow}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-50 text-balance">
            {t.geoBannerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {t.geoBannerDesc}
          </p>
        </div>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Turkish Cities Cards List */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-semibold font-display text-slate-900 dark:text-white">
              {t.geoCityListTitle}
            </h3>
            <button
              onClick={() => setSelectedCity('ALL')}
              className={`text-xs cursor-pointer ${
                selectedCity === 'ALL'
                  ? 'text-red-600 font-bold'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              {t.geoAllCities}
            </button>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {sortedCities.map(([city, data]) => {
              const isSelected = selectedCity === city;

              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-red-50 dark:bg-red-950/40 border-red-400 dark:border-red-600 shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                      {city}
                    </span>
                    <span className="text-xs font-bold font-display px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 tabular-nums">
                      {data.students.length} {t.studentsUnit}
                    </span>
                  </div>

                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between mt-1">
                    <span>{data.universities.size} {t.campusesUnit}</span>
                    <span className="tabular-nums">
                      S3: {data.s3} · S2: {data.s2}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Students & University Roster in Selected City */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 transition-colors">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                {selectedCity === 'ALL'
                  ? t.geoAllCitiesStudents
                  : `${t.geoStudentsIn} ${selectedCity}`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {activeCityData
                  ? `${activeCityData.students.length} ${t.geoScholarsInCampuses} ${activeCityData.universities.size} ${t.campusesUnit.toLowerCase()}`
                  : `${students.length} ${t.studentsUnit} ${t.totalRegistered.toLowerCase()}`}
              </p>
            </div>
          </div>

          {/* Student list */}
          <motion.div layout className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            <AnimatePresence mode="popLayout">
            {(activeCityData ? activeCityData.students : students).map((s) => (
              <motion.div
                key={s.id}
                layout="position"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelectStudent(s)}
                className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        s.degree === 'S3'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      }`}
                    >
                      {s.degree}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
                      {s.name}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate">
                    {s.major} · {s.university}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {t.originLabel}: {s.cityOrigin ? `${s.cityOrigin}, ` : ''}{s.provinceOrigin}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-red-600 dark:text-red-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
                    {t.btnDetail}
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </span>
                </div>
              </motion.div>
            ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
