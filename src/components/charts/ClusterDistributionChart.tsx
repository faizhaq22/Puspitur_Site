import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../../types/student';

import { Translations, translateCluster } from '../../i18n/translations';

interface ClusterDistributionChartProps {
  students: Student[];
  selectedCluster: string;
  onSelectCluster: (cluster: string) => void;
  t: Translations;
}

const CLUSTER_COLORS: Record<string, string> = {
  'Teknik dan Rekayasa': '#3b82f6', // blue-500
  'Ekonomi dan Bisnis': '#10b981', // emerald-500
  'Ilmu Sosial dan Politik': '#8b5cf6', // purple-500
  'Pendidikan': '#f59e0b', // amber-500
  'Hukum': '#0ea5e9', // sky-500
  'Ilmu Agama / Studi Islam': '#06b6d4', // cyan-500
  'Sains dan Matematika': '#ec4899', // pink-500
  'Pertanian dan Pangan': '#84cc16', // lime-500
  'Ilmu Komputer / AI / Data Science': '#6366f1', // indigo-500
  'Seni, Desain, dan Humaniora': '#f97316', // orange-500
  'Arsitektur Perencanaan': '#14b8a6', // teal-500
  'Kesehatan dan Kedokteran': '#ef4444', // red-500
  'Lainnya': '#64748b', // slate-500
};

export const ClusterDistributionChart: React.FC<ClusterDistributionChartProps> = ({
  students,
  selectedCluster,
  onSelectCluster,
  t,
}) => {
  const [hoveredCluster, setHoveredCluster] = useState<string | null>(null);

  const clusterCounts: Record<string, number> = {};
  students.forEach((s) => {
    const cl = s.disciplineCluster || 'Lainnya';
    clusterCounts[cl] = (clusterCounts[cl] || 0) + 1;
  });

  const total = students.length;
  const sortedClusters = Object.entries(clusterCounts).sort((a, b) => b[1] - a[1]);

  // Generate larger high-precision SVG donut slices
  const radius = 104;
  const center = 120;
  let accumulatedAngle = 0;

  const slices = sortedClusters.map(([cluster, count]) => {
    const fraction = total > 0 ? count / total : 0;
    const angle = fraction * 360;
    const startAngle = accumulatedAngle;
    accumulatedAngle += angle;

    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((startAngle + angle - 90) * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;
    const path =
      fraction >= 0.999
        ? `M ${center} ${center - radius} A ${radius} ${radius} 0 1 1 ${center - 0.001} ${center - radius} Z`
        : `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    const color = CLUSTER_COLORS[cluster] || '#94a3b8';
    const isSelected = selectedCluster === cluster;
    const isHovered = hoveredCluster === cluster;

    return {
      cluster,
      count,
      fraction,
      percentage: Math.round(fraction * 100),
      path,
      color,
      isSelected,
      isHovered,
    };
  });

  const activeDisplay = hoveredCluster
    ? slices.find((s) => s.cluster === hoveredCluster)
    : selectedCluster !== 'ALL'
    ? slices.find((s) => s.cluster === selectedCluster)
    : null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 transition-colors">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-semibold font-display text-slate-900 dark:text-white">
            {t.chartClusterTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.chartClusterSub}
          </p>
        </div>
        {selectedCluster !== 'ALL' && (
          <button
            onClick={() => onSelectCluster('ALL')}
            className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium cursor-pointer"
          >
            {t.chartResetFilter}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Enlarged Donut Chart Visual */}
        <div className="md:col-span-6 lg:col-span-5 flex flex-col items-center justify-center relative py-2">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 max-w-full">
            <svg viewBox="0 0 240 240" className="w-full h-full drop-shadow-xs overflow-visible">
              {slices.map((slice) => (
                <motion.path
                  key={slice.cluster}
                  d={slice.path}
                  fill={slice.color}
                  stroke="currentColor"
                  strokeWidth={slices.length > 1 ? 1.5 : 0}
                  style={{ transformOrigin: `${center}px ${center}px` }}
                  animate={{
                    scale: slice.isHovered || slice.isSelected ? 1.03 : 1,
                    opacity:
                      selectedCluster === 'ALL'
                        ? hoveredCluster
                          ? slice.isHovered
                            ? 1
                            : 0.55
                          : 0.92
                        : slice.isSelected
                        ? 1
                        : slice.isHovered
                        ? 0.72
                        : 0.35,
                  }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="text-white dark:text-slate-900 cursor-pointer"
                  onMouseEnter={() => setHoveredCluster(slice.cluster)}
                  onMouseLeave={() => setHoveredCluster(null)}
                  onClick={() =>
                    onSelectCluster(selectedCluster === slice.cluster ? 'ALL' : slice.cluster)
                  }
                />
              ))}
              {/* Inner cutout for Donut */}
              <circle
                cx={center}
                cy={center}
                r={radius * 0.58}
                className="fill-white dark:fill-slate-900 transition-colors pointer-events-none"
              />
            </svg>

            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDisplay ? activeDisplay.cluster : 'all-total'}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center justify-center"
                >
                  <span className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tabular-nums leading-none">
                    {activeDisplay ? activeDisplay.count : total}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 max-w-[140px] line-clamp-2 mt-1 leading-tight">
                    {activeDisplay ? translateCluster(activeDisplay.cluster, t) : t.kpiTotalStudents}
                  </span>
                  {activeDisplay && (
                    <span className="text-xs sm:text-sm font-bold text-red-600 dark:text-red-400 tabular-nums mt-0.5">
                      {activeDisplay.percentage}%
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500 mt-3 text-center">
            {t.chartClickToFilter}
          </span>
        </div>

        {/* Cluster List Breakdown */}
        <div className="md:col-span-6 lg:col-span-7 space-y-2">
          {sortedClusters.map(([cluster, count]) => {
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            const color = CLUSTER_COLORS[cluster] || '#94a3b8';
            const isSelected = selectedCluster === cluster;

            return (
              <motion.button
                key={cluster}
                layout="position"
                type="button"
                onClick={() => onSelectCluster(isSelected ? 'ALL' : cluster)}
                onMouseEnter={() => setHoveredCluster(cluster)}
                onMouseLeave={() => setHoveredCluster(null)}
                className={`w-full text-left p-2 rounded-lg transition-colors text-xs cursor-pointer ${
                  isSelected
                    ? 'bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-300 dark:ring-slate-700'
                    : hoveredCluster === cluster
                    ? 'bg-slate-50 dark:bg-slate-800/70'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: color }}
                    />
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {translateCluster(cluster, t)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    <span className="font-semibold text-slate-900 dark:text-white">{count}</span>
                    <span className="text-slate-400 dark:text-slate-500">({pct}%)</span>
                  </div>
                </div>

                {/* Progress track */}
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    initial={false}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      backgroundColor: color,
                    }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
