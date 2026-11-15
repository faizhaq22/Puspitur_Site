import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  MapPin,
  ChevronDown,
  Navigation,
} from 'lucide-react';
import { LiveDateTimeWeather } from '../hooks/useLiveDateTimeWeather';
import { Translations } from '../i18n/translations';

interface LiveWeatherClockWidgetProps {
  data: LiveDateTimeWeather;
  t: Translations;
}

function getWeatherIcon(code: number, isDay: boolean) {
  if (code === 0) {
    return <Sun className="w-4 h-4 text-amber-500 animate-[spin_12s_linear_infinite]" />;
  }
  if (code === 1 || code === 2) {
    return <CloudSun className="w-4 h-4 text-amber-400" />;
  }
  if (code === 3 || code === 45 || code === 48) {
    return <Cloud className="w-4 h-4 text-slate-400" />;
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain className="w-4 h-4 text-blue-400" />;
  }
  if (code >= 71 && code <= 77) {
    return <CloudSnow className="w-4 h-4 text-sky-300" />;
  }
  if (code >= 95) {
    return <CloudLightning className="w-4 h-4 text-purple-400" />;
  }
  return isDay ? <Sun className="w-4 h-4 text-amber-500" /> : <Cloud className="w-4 h-4 text-slate-400" />;
}

export const LiveWeatherClockWidget: React.FC<LiveWeatherClockWidgetProps> = ({ data, t }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { timeStr, dateStr, weather, isLoadingWeather, activePreset, setPreset } = data;

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  return (
    <div className="relative inline-flex items-center gap-2 sm:gap-3 px-3 py-1.5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/90 dark:border-slate-800 rounded-xl shadow-2xs text-xs text-slate-700 dark:text-slate-200">
      {/* Time & Date */}
      <div className="flex items-center gap-2 pr-2.5 border-r border-slate-200 dark:border-slate-800">
        <Clock className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
        <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums tracking-tight">
          {timeStr}
        </span>
        <span className="hidden lg:inline text-[11px] text-slate-500 dark:text-slate-400">
          · {dateStr}
        </span>
      </div>

      {/* Weather from Location */}
      <div className="flex items-center gap-2">
        {isLoadingWeather && !weather ? (
          <span className="text-[11px] text-slate-400 animate-pulse">{t.weatherLoading}</span>
        ) : weather ? (
          <div className="flex items-center gap-1.5">
            {getWeatherIcon(weather.weatherCode, weather.isDay)}
            <span className="font-bold text-slate-900 dark:text-white tabular-nums">
              {weather.temperature}°C
            </span>
            <span className="hidden sm:inline text-[11px] text-slate-500 dark:text-slate-400">
              {weather.conditionLabel}
            </span>
          </div>
        ) : null}

        {/* Location Selector Dropdown Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex items-center gap-1 pl-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
          title={t.weatherChangeLocationTitle}
        >
          {activePreset === 'live' ? (
            <Navigation className="w-3 h-3 text-red-600 dark:text-red-400 fill-current" />
          ) : (
            <MapPin className="w-3 h-3 text-red-600 dark:text-red-400" />
          )}
          <span className="truncate max-w-[85px] sm:max-w-[110px]">
            {weather?.city || t.weatherLocationFallback}
          </span>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </button>
      </div>

      {/* Location Dropdown Menu */}
      <AnimatePresence>
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsMenuOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-full mt-1.5 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg p-1 z-50 text-xs"
          >
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {t.weatherLocationTitle}
            </div>
            <button
              type="button"
              onClick={() => {
                setPreset('live');
                setIsMenuOpen(false);
              }}
              className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                activePreset === 'live'
                  ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 font-bold'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-red-600 fill-current" />
                {t.weatherLiveGps}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreset('istanbul');
                setIsMenuOpen(false);
              }}
              className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                activePreset === 'istanbul'
                  ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 font-bold'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span>🇹🇷</span> İstanbul, Türkiye
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreset('ankara');
                setIsMenuOpen(false);
              }}
              className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                activePreset === 'ankara'
                  ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 font-bold'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span>🇹🇷</span> Ankara, Türkiye
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreset('jakarta');
                setIsMenuOpen(false);
              }}
              className={`w-full text-left px-2 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                activePreset === 'jakarta'
                  ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 font-bold'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span>🇮🇩</span> Jakarta, Indonesia
              </span>
            </button>
          </motion.div>
        </>
      )}
      </AnimatePresence>
    </div>
  );
};
