import React from 'react';

const pulseBar =
  'animate-pulse motion-reduce:animate-none bg-slate-200/85 dark:bg-slate-800 rounded';

export const KpiMetricsSkeleton: React.FC<{ label: string }> = ({ label }) => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`h-3 w-20 ${pulseBar}`} />
            <div className={`h-4 w-4 rounded-md ${pulseBar}`} />
          </div>
          <div className="flex items-baseline gap-2">
            <div className={`h-8 w-14 rounded-md ${pulseBar}`} />
            <div className={`h-3.5 w-10 ${pulseBar}`} />
          </div>
          <div className={`mt-3 h-3 w-24 ${pulseBar}`} />
        </div>
      ))}
    </div>
  );
};

export type ChartSkeletonVariant =
  | 'horizontal-bars'
  | 'map'
  | 'vertical-columns'
  | 'trends'
  | 'tags';

interface ChartCardSkeletonProps {
  variant: ChartSkeletonVariant;
  label: string;
}

export const ChartCardSkeleton: React.FC<ChartCardSkeletonProps> = ({ variant, label }) => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5"
    >
      <span className="sr-only">{label}</span>

      {/* Card Title & Subtitle Header */}
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div className={`h-4 w-4 rounded-md shrink-0 ${pulseBar}`} />
            <div className={`h-4 w-52 max-w-[75%] ${pulseBar}`} />
          </div>
          <div className={`h-3 w-72 max-w-[90%] ${pulseBar}`} />
        </div>
        {(variant === 'map' || variant === 'trends') && (
          <div className={`h-7 w-32 rounded-lg shrink-0 ${pulseBar}`} />
        )}
      </div>

      {/* Variant Body Matching Target Chart Geometry */}
      {variant === 'horizontal-bars' && (
        <div className="space-y-3.5 py-1">
          {[88, 72, 61, 50, 42, 33].map((widthPct, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <div className={`h-3 ${pulseBar}`} style={{ width: `${Math.max(widthPct - 38, 22)}%` }} />
                <div className={`h-3 w-10 ${pulseBar}`} />
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800/50 overflow-hidden">
                <div
                  className={`h-full rounded-full ${pulseBar}`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {variant === 'map' && (
        <div className="space-y-3">
          <div className="h-64 w-full rounded-xl bg-slate-100/80 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-center p-6">
            <div className="w-full max-w-md space-y-3">
              <div className={`h-28 w-full rounded-2xl ${pulseBar} opacity-75`} />
              <div className="grid grid-cols-3 gap-2">
                <div className={`h-4 w-full ${pulseBar}`} />
                <div className={`h-4 w-full ${pulseBar}`} />
                <div className={`h-4 w-full ${pulseBar}`} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 pt-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`h-7 rounded-lg ${pulseBar}`} />
            ))}
          </div>
        </div>
      )}

      {variant === 'vertical-columns' && (
        <div className="h-44 pt-4 flex items-end justify-between gap-2 sm:gap-4 px-2">
          {[18, 28, 38, 52, 65, 86, 100, 74].map((hPct, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end gap-2">
              <div className="w-full max-w-[36px] flex-1 flex items-end">
                <div
                  className={`w-full rounded-t-md ${pulseBar}`}
                  style={{ height: `${hPct}%` }}
                />
              </div>
              <div className={`h-2.5 w-8 ${pulseBar}`} />
            </div>
          ))}
        </div>
      )}

      {variant === 'trends' && (
        <div className="space-y-4">
          {/* 4-column summary strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-3 border-y border-slate-100 dark:border-slate-800">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="space-y-2">
                <div className={`h-2.5 w-24 ${pulseBar}`} />
                <div className={`h-6 w-20 ${pulseBar}`} />
              </div>
            ))}
          </div>
          {/* SVG trend chart canvas */}
          <div className="h-56 pt-3 flex items-end justify-between gap-3 px-2">
            {[20, 90, 42, 76, 54, 70, 48, 36].map((hPct, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end gap-2">
                <div className="w-full max-w-[34px] flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-md ${pulseBar}`}
                    style={{ height: `${hPct}%` }}
                  />
                </div>
                <div className={`h-2.5 w-9 ${pulseBar}`} />
              </div>
            ))}
          </div>
          {/* Compact table rows */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="flex items-center justify-between gap-4 py-1.5">
                <div className={`h-3 w-12 ${pulseBar}`} />
                <div className={`h-3 w-16 ${pulseBar}`} />
                <div className={`h-3 w-16 ${pulseBar}`} />
                <div className={`h-3 w-14 ${pulseBar}`} />
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === 'tags' && (
        <div className="flex flex-wrap gap-2 py-2">
          {[110, 84, 132, 92, 76, 124, 96, 108, 72, 118, 88, 102].map((wPx, idx) => (
            <div
              key={idx}
              className={`h-7 rounded-md ${pulseBar}`}
              style={{ width: `${wPx}px` }}
            />
          ))}
        </div>
      )}

      {/* Footer line */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className={`h-3 w-36 ${pulseBar}`} />
        <div className={`h-3 w-24 ${pulseBar}`} />
      </div>
    </div>
  );
};

export const DashboardShowcaseCardSkeleton: React.FC<{ count?: number; label: string }> = ({
  count = 6,
  label,
}) => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <div className={`h-3.5 w-36 ${pulseBar}`} />
            <div className={`h-4 w-7 rounded ${pulseBar}`} />
          </div>
          <div className={`h-3 w-44 max-w-[85%] ${pulseBar}`} />
          <div className={`h-2.5 w-48 max-w-[92%] ${pulseBar}`} />
        </div>
      ))}
    </div>
  );
};

export const DirectoryStudentCardSkeleton: React.FC<{ count?: number; label: string }> = ({
  count = 9,
  label,
}) => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between"
        >
          <div>
            {/* Header row matching degree badge + name & major */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className={`w-10 h-10 rounded-lg shrink-0 ${pulseBar}`} />
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className={`h-4 w-36 max-w-[85%] ${pulseBar}`} />
                  <div className={`h-3 w-28 max-w-[70%] ${pulseBar}`} />
                </div>
              </div>
              <div className={`w-6 h-6 rounded-md shrink-0 ${pulseBar}`} />
            </div>

            {/* University & location */}
            <div className="space-y-2 mb-3">
              <div className={`h-3 w-48 max-w-[88%] ${pulseBar}`} />
              <div className={`h-3 w-40 max-w-[76%] ${pulseBar}`} />
            </div>

            {/* Research Focus preview box */}
            <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1.5">
              <div className={`h-2.5 w-full ${pulseBar}`} />
              <div className={`h-2.5 w-3/4 ${pulseBar}`} />
            </div>
          </div>

          {/* Card Footer */}
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className={`h-3 w-20 ${pulseBar}`} />
            <div className={`h-3 w-20 ${pulseBar}`} />
          </div>
        </div>
      ))}
    </div>
  );
};

export const DirectoryTableSkeleton: React.FC<{ rows?: number; label: string }> = ({
  rows = 8,
  label,
}) => {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={label}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs"
    >
      <span className="sr-only">{label}</span>
      <div className="overflow-x-auto">
        <div className="min-w-[720px]">
          <div className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 py-3 px-4 grid grid-cols-8 gap-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={`h-3 ${i === 0 ? 'w-24' : 'w-16'} ${pulseBar}`} />
            ))}
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {Array.from({ length: rows }).map((_, rIdx) => (
              <div key={rIdx} className="py-3.5 px-4 grid grid-cols-8 gap-3 items-center">
                <div className={`h-3.5 w-28 ${pulseBar}`} />
                <div className={`h-3.5 w-8 ${pulseBar}`} />
                <div className={`h-3.5 w-24 ${pulseBar}`} />
                <div className={`h-3.5 w-28 ${pulseBar}`} />
                <div className={`h-3.5 w-16 ${pulseBar}`} />
                <div className={`h-3.5 w-20 ${pulseBar}`} />
                <div className={`h-3.5 w-10 mx-auto ${pulseBar}`} />
                <div className={`h-3.5 w-14 ml-auto ${pulseBar}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
