import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../../types/student';
import { MapPin, GraduationCap, Building2, ZoomIn, Globe } from 'lucide-react';
import { Translations } from '../../i18n/translations';
import { TURKEY_CITY_COORDS, normalizeTurkeyCityKey } from '../../constants/turkeyCities';

interface GeographicTurkeyChartProps {
  students: Student[];
  selectedCity: string;
  onSelectCity: (city: string) => void;
  t: Translations;
}

const MAP_WIDTH = 800;
const MAP_HEIGHT = 355;
const MIN_LON = 25.8;
const MAX_LON = 45.0;
const MIN_LAT = 35.8;
const MAX_LAT = 42.4;
const PAD_X = 20;
const PAD_Y = 16;

function projectLatLon(lat: number, lon: number): { x: number; y: number } {
  const x = PAD_X + ((lon - MIN_LON) / (MAX_LON - MIN_LON)) * (MAP_WIDTH - PAD_X * 2);
  const y = PAD_Y + ((MAX_LAT - lat) / (MAX_LAT - MIN_LAT)) * (MAP_HEIGHT - PAD_Y * 2);
  return { x, y };
}

function buildPolygonPath(points: [number, number][]): string {
  return (
    points
      .map(([lat, lon], idx) => {
        const { x, y } = projectLatLon(lat, lon);
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ') + ' Z'
  );
}

// Anatolia mainland coastline & borders [lat, lon]
const ANATOLIA_COORDS: [number, number][] = [
  [41.22, 29.15],
  [41.18, 29.65],
  [41.20, 30.65],
  [41.45, 31.78],
  [41.68, 32.38],
  [41.98, 33.40],
  [42.03, 35.15],
  [41.72, 35.95],
  [41.29, 36.34],
  [41.14, 37.28],
  [40.98, 37.88],
  [40.92, 38.39],
  [41.01, 39.72],
  [41.04, 40.52],
  [41.48, 41.52],
  [41.55, 42.65],
  [41.10, 43.45],
  [40.05, 43.65],
  [39.92, 44.55],
  [39.68, 44.80],
  [39.25, 44.38],
  [38.50, 44.32],
  [37.65, 44.68],
  [37.15, 44.78],
  [37.30, 43.55],
  [37.18, 42.45],
  [37.06, 41.22],
  [36.85, 39.95],
  [36.70, 38.80],
  [36.82, 37.98],
  [36.68, 37.10],
  [36.25, 36.60],
  [35.90, 36.15],
  [36.08, 35.95],
  [36.58, 36.17],
  [36.75, 35.75],
  [36.56, 35.34],
  [36.79, 34.62],
  [36.30, 33.90],
  [36.02, 32.84],
  [36.54, 32.00],
  [36.88, 30.70],
  [36.20, 29.64],
  [36.62, 29.11],
  [36.85, 28.27],
  [36.68, 27.45],
  [37.03, 27.42],
  [37.40, 27.25],
  [37.86, 27.26],
  [38.15, 26.85],
  [38.32, 26.30],
  [38.42, 27.14],
  [38.80, 26.95],
  [39.32, 26.69],
  [39.55, 26.15],
  [40.15, 26.40],
  [40.40, 27.25],
  [40.35, 27.97],
  [40.42, 28.90],
  [40.66, 29.27],
  [40.76, 29.92],
  [40.78, 29.40],
  [41.00, 29.02],
];

// Eastern Thrace (European Türkiye) [lat, lon]
const THRACE_COORDS: [number, number][] = [
  [41.24, 29.10],
  [41.55, 28.15],
  [41.98, 28.02],
  [42.08, 27.35],
  [41.95, 26.35],
  [41.67, 26.55],
  [41.10, 26.35],
  [40.72, 26.08],
  [40.58, 26.75],
  [40.05, 26.20],
  [40.42, 26.67],
  [40.98, 27.51],
  [41.08, 28.24],
  [41.00, 28.98],
];

const LAKE_VAN_COORDS: [number, number][] = [
  [38.90, 42.95],
  [38.75, 43.30],
  [38.42, 43.15],
  [38.38, 42.65],
  [38.62, 42.42],
  [38.85, 42.68],
];

const ANATOLIA_PATH = buildPolygonPath(ANATOLIA_COORDS);
const THRACE_PATH = buildPolygonPath(THRACE_COORDS);
const LAKE_VAN_PATH = buildPolygonPath(LAKE_VAN_COORDS);

interface CityAggregate {
  total: number;
  univs: Set<string>;
  s3: number;
  s2: number;
}

export const GeographicTurkeyChart: React.FC<GeographicTurkeyChartProps> = ({
  students,
  selectedCity,
  onSelectCity,
  t,
}) => {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [isMarmaraZoom, setIsMarmaraZoom] = useState<boolean>(false);

  const viewBox = useMemo(
    () =>
      isMarmaraZoom
        ? { x: 12, y: 20, w: 292, h: 130 }
        : { x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT },
    [isMarmaraZoom]
  );
  const zoomScale = viewBox.w / MAP_WIDTH;

  const { sortedCities, maxCityCount, cityCounts } = useMemo(() => {
    const counts: Record<string, CityAggregate> = {};
    students.forEach((s) => {
      const c = s.cityTurkey || t.otherLabel;
      if (!counts[c]) {
        counts[c] = { total: 0, univs: new Set(), s3: 0, s2: 0 };
      }
      counts[c].total += 1;
      if (s.university) counts[c].univs.add(s.university);
      if (s.degree === 'S3') counts[c].s3 += 1;
      else counts[c].s2 += 1;
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1].total - a[1].total);
    const max = sorted.length > 0 ? sorted[0][1].total : 1;
    return { sortedCities: sorted, maxCityCount: max, cityCounts: counts };
  }, [students, t.otherLabel]);

  const mapMarkers = useMemo(() => {
    return sortedCities
      .map(([city, data]) => {
        const coords = TURKEY_CITY_COORDS[normalizeTurkeyCityKey(city)];
        if (!coords) return null;
        const pos = projectLatLon(coords[0], coords[1]);
        const ratio = data.total / maxCityCount;
        const radius = Math.max(4.5, Math.min(16, 4.5 + Math.sqrt(ratio) * 11.5));
        return { city, data, pos, radius };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [sortedCities, maxCityCount]);

  // Draw smaller markers last so small hubs near Istanbul/Bursa remain easily hoverable on top
  const renderOrderMarkers = useMemo(
    () => [...mapMarkers].sort((a, b) => b.data.total - a.data.total),
    [mapMarkers]
  );

  const hoveredMarker = hoveredCity
    ? mapMarkers.find((m) => m.city === hoveredCity) || null
    : null;
  const hoveredCityData = hoveredCity ? cityCounts[hoveredCity] || null : null;

  const isMarkerInsideViewBox = (x: number, y: number) =>
    x >= viewBox.x &&
    x <= viewBox.x + viewBox.w &&
    y >= viewBox.y &&
    y <= viewBox.y + viewBox.h;

  // Compute safe tooltip anchor classes inside active map viewBox
  const getTooltipPositionClasses = (x: number, y: number) => {
    const yPct = (y - viewBox.y) / viewBox.h;
    const xPct = (x - viewBox.x) / viewBox.w;
    const verticalClass = yPct < 0.42 ? 'top-full mt-3' : 'bottom-full mb-3';
    const horizontalClass =
      xPct < 0.24
        ? 'left-0 -translate-x-[12%]'
        : xPct > 0.76
        ? 'left-0 -translate-x-[88%]'
        : 'left-0 -translate-x-1/2';
    return { verticalClass, horizontalClass, isBelow: yPct < 0.42, xPct };
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 transition-colors">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="text-base font-semibold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-600 dark:text-red-400" />
            {t.chartCitiesTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {t.chartCitiesSub}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {selectedCity !== 'ALL' && (
            <button
              type="button"
              onClick={() => onSelectCity('ALL')}
              className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium cursor-pointer whitespace-nowrap"
            >
              {t.allCities}
            </button>
          )}
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-medium">
            <button
              type="button"
              onClick={() => setIsMarmaraZoom(false)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                !isMarmaraZoom
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Globe className="w-3 h-3" />
              <span className="hidden sm:inline">{t.mapZoomAll}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsMarmaraZoom(true)}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                isMarmaraZoom
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <ZoomIn className="w-3 h-3" />
              <span>{t.mapZoomMarmara}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Türkiye Map with Hover Tooltip Popup */}
      <div className="relative mb-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-sky-50/50 dark:bg-slate-950/70 p-2 sm:p-3 overflow-visible">
        <svg
          viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.w} ${viewBox.h}`}
          className="w-full h-auto block select-none transition-all duration-300"
          role="img"
          aria-label={t.chartCitiesTitle}
        >
          {/* Subtle graticule lines */}
          <g className="stroke-sky-200/50 dark:stroke-slate-800/80" strokeWidth="0.75" strokeDasharray="3 4">
            <line x1={PAD_X} y1={MAP_HEIGHT * 0.25} x2={MAP_WIDTH - PAD_X} y2={MAP_HEIGHT * 0.25} />
            <line x1={PAD_X} y1={MAP_HEIGHT * 0.55} x2={MAP_WIDTH - PAD_X} y2={MAP_HEIGHT * 0.55} />
            <line x1={PAD_X} y1={MAP_HEIGHT * 0.85} x2={MAP_WIDTH - PAD_X} y2={MAP_HEIGHT * 0.85} />
            <line x1={MAP_WIDTH * 0.25} y1={PAD_Y} x2={MAP_WIDTH * 0.25} y2={MAP_HEIGHT - PAD_Y} />
            <line x1={MAP_WIDTH * 0.5} y1={PAD_Y} x2={MAP_WIDTH * 0.5} y2={MAP_HEIGHT - PAD_Y} />
            <line x1={MAP_WIDTH * 0.75} y1={PAD_Y} x2={MAP_WIDTH * 0.75} y2={MAP_HEIGHT - PAD_Y} />
          </g>

          {/* Türkiye Landmass Polygons */}
          <path
            d={ANATOLIA_PATH}
            className="fill-slate-100 dark:fill-slate-800/90 stroke-slate-300 dark:stroke-slate-700 transition-colors"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d={THRACE_PATH}
            className="fill-slate-100 dark:fill-slate-800/90 stroke-slate-300 dark:stroke-slate-700 transition-colors"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Lake Van */}
          <path
            d={LAKE_VAN_PATH}
            className="fill-sky-100 dark:fill-slate-900 stroke-sky-300/70 dark:stroke-slate-700"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* Interactive City Markers */}
          {renderOrderMarkers.map(({ city, data, pos, radius }) => {
            const isSelected = selectedCity === city;
            const isHovered = hoveredCity === city;
            const isDimmed = selectedCity !== 'ALL' && !isSelected && !isHovered;
            const scaledRadius = radius * zoomScale;
            const showStaticLabel =
              isSelected ||
              isHovered ||
              isMarmaraZoom ||
              sortedCities.slice(0, 4).some(([c]) => c === city);

            return (
              <g
                key={city}
                transform={`translate(${pos.x}, ${pos.y})`}
                className="cursor-pointer outline-none"
                tabIndex={0}
                role="button"
                aria-label={`${city}: ${data.total} ${t.studentsStudyingUnit}`}
                onMouseEnter={() => setHoveredCity(city)}
                onMouseLeave={() => setHoveredCity((prev) => (prev === city ? null : prev))}
                onFocus={() => setHoveredCity(city)}
                onBlur={() => setHoveredCity((prev) => (prev === city ? null : prev))}
                onClick={() => onSelectCity(isSelected ? 'ALL' : city)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCity(isSelected ? 'ALL' : city);
                  }
                }}
              >
                {/* Invisible hit target for easy hover on small cities */}
                <circle r={Math.max(14 * zoomScale, scaledRadius + 4 * zoomScale)} fill="transparent" />

                {/* Selected concentric pulse ring */}
                {isSelected && (
                  <motion.circle
                    initial={{ r: scaledRadius, opacity: 0.7 }}
                    animate={{ r: scaledRadius + 10 * zoomScale, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                    className="fill-none stroke-red-500 dark:stroke-red-400"
                    strokeWidth={1.5 * zoomScale}
                  />
                )}

                {/* Outer halo on hover or selection */}
                {(isSelected || isHovered) && (
                  <circle
                    r={scaledRadius + 5.5 * zoomScale}
                    className={
                      isSelected
                        ? 'fill-red-500/25 dark:fill-red-400/25 stroke-red-500/50'
                        : 'fill-red-500/20 dark:fill-red-400/20'
                    }
                    strokeWidth={isSelected ? 1.5 * zoomScale : 0}
                  />
                )}

                {/* Proportional city dot */}
                <motion.circle
                  initial={false}
                  animate={{
                    r: isHovered ? scaledRadius + 1.5 * zoomScale : scaledRadius,
                  }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className={
                    isSelected || isHovered
                      ? 'fill-red-600 dark:fill-red-500 stroke-white dark:stroke-slate-900'
                      : isDimmed
                      ? 'fill-red-400/40 dark:fill-red-500/35 stroke-white/70 dark:stroke-slate-900/70'
                      : 'fill-red-600/85 dark:fill-red-500/85 stroke-white dark:stroke-slate-900'
                  }
                  strokeWidth={1.75 * zoomScale}
                />

                {/* City label for top hubs, zoomed hubs, or active city */}
                {showStaticLabel && !isHovered && (
                  <text
                    y={scaledRadius + 10.5 * zoomScale}
                    textAnchor="middle"
                    fontSize={10 * zoomScale}
                    strokeWidth={2.5 * zoomScale}
                    style={{ paintOrder: 'stroke' }}
                    className={`font-semibold pointer-events-none select-none stroke-white/85 dark:stroke-slate-900/90 ${
                      isSelected
                        ? 'fill-red-700 dark:fill-red-300'
                        : 'fill-slate-600 dark:fill-slate-300'
                    }`}
                  >
                    {city}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Floating Interactive City Hover Tooltip Popup */}
        <AnimatePresence>
          {hoveredMarker &&
            hoveredCityData &&
            isMarkerInsideViewBox(hoveredMarker.pos.x, hoveredMarker.pos.y) && (() => {
              const { verticalClass, horizontalClass, isBelow, xPct } = getTooltipPositionClasses(
                hoveredMarker.pos.x,
                hoveredMarker.pos.y
              );
              const leftPct = ((hoveredMarker.pos.x - viewBox.x) / viewBox.w) * 100;
              const topPct = ((hoveredMarker.pos.y - viewBox.y) / viewBox.h) * 100;

              return (
                <motion.div
                  key={hoveredMarker.city}
                  role="tooltip"
                  initial={{ opacity: 0, y: isBelow ? -4 : 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: isBelow ? -4 : 4, scale: 0.96 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="absolute z-30 pointer-events-none"
                >
                  <div
                    className={`absolute ${verticalClass} ${horizontalClass} w-56 rounded-xl bg-slate-900/95 dark:bg-slate-800/95 text-white px-3.5 py-2.5 shadow-xl border border-slate-700/80 backdrop-blur-xs`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-700/70">
                      <span className="font-bold text-xs flex items-center gap-1.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                        <span className="truncate">{hoveredMarker.city}</span>
                      </span>
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30 shrink-0">
                        Türkiye
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1.5 mb-1.5">
                      <span className="text-lg font-extrabold font-display text-white tabular-nums leading-none">
                        {hoveredCityData.total}
                      </span>
                      <span className="text-[11px] text-slate-300 font-medium">
                        {t.studentsStudyingUnit}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-300 gap-2">
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="w-3 h-3 text-slate-400" />
                        {hoveredCityData.univs.size} {t.campusesUnit}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums text-slate-300">
                        <GraduationCap className="w-3 h-3 text-amber-400" />
                        S3: {hoveredCityData.s3} · S2: {hoveredCityData.s2}
                      </span>
                    </div>

                    {/* Pointer Arrow */}
                    <div
                      className={`absolute w-2.5 h-2.5 bg-slate-900/95 dark:bg-slate-800/95 border-slate-700/80 -translate-x-1/2 rotate-45 ${
                        isBelow
                          ? '-top-1.5 border-l border-t'
                          : '-bottom-1.5 border-r border-b'
                      }`}
                      style={{
                        left: xPct < 0.24 ? '12%' : xPct > 0.76 ? '88%' : '50%',
                      }}
                    />
                  </div>
                </motion.div>
              );
            })()}
        </AnimatePresence>
      </div>

      {/* Grid of City Hubs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[185px] overflow-y-auto pr-1">
        <AnimatePresence mode="popLayout">
          {sortedCities.map(([city, data]) => {
            const isSelected = selectedCity === city;
            const isHovered = hoveredCity === city;
            const ratio = Math.round((data.total / maxCityCount) * 100);

            return (
              <motion.button
                key={city}
                layout="position"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                type="button"
                onClick={() => onSelectCity(isSelected ? 'ALL' : city)}
                onMouseEnter={() => setHoveredCity(city)}
                onMouseLeave={() => setHoveredCity((prev) => (prev === city ? null : prev))}
                title={`${city}: ${data.total} ${t.studentsStudyingUnit}`}
                className={`p-2.5 rounded-lg text-left transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-red-50 dark:bg-red-950/40 border-red-400 dark:border-red-600 shadow-sm'
                    : isHovered
                    ? 'bg-red-50/50 dark:bg-red-950/20 border-red-300 dark:border-red-700'
                    : 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-1 mb-1">
                  <span className="font-semibold text-xs text-slate-900 dark:text-white truncate">
                    {city}
                  </span>
                  <span className="text-xs font-bold font-display text-red-700 dark:text-red-400 tabular-nums shrink-0">
                    {data.total}
                  </span>
                </div>

                <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1.5 truncate">
                  {data.univs.size} {t.campusesUnit} (S3: {data.s3}, S2: {data.s2})
                </div>

                {/* Progress track */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-red-600 dark:bg-red-500 rounded-full"
                    initial={false}
                    animate={{ width: `${ratio}%` }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <span>{sortedCities.length} {t.showingCitiesCount}</span>
        <span>{t.chartClickToFilter}</span>
      </div>
    </div>
  );
};
