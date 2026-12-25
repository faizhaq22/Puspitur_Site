import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Moon,
  Sun,
  RefreshCw,
  Search,
  X,
  ArrowRight,
  School,
  Sparkles,
  ChevronDown,
  Menu,
  MapPin,
  Network,
  LayoutDashboard,
  Users,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { Language, Translations } from '../i18n/translations';
import { Student } from '../types/student';
import { LiveWeatherClockWidget } from './LiveWeatherClockWidget';
import { LiveDateTimeWeather } from '../hooks/useLiveDateTimeWeather';

export interface WorkspaceSheetConfig {
  spreadsheetId: string;
  spreadsheetName: string;
  sheetTitle: string;
  webViewLink?: string;
}

export interface SyncMeta {
  sheetUrl: string;
  isSheetConnected?: boolean;
  workspaceSheet?: WorkspaceSheetConfig | null;
  lastSyncedAt: string | null;
  lastSyncStatus: 'idle' | 'ok' | 'error';
  lastSyncMessage: string;
}

interface NavbarProps {
  activeTab: 'dashboard' | 'directory' | 'geo' | 'research';
  setActiveTab: (tab: 'dashboard' | 'directory' | 'geo' | 'research') => void;
  onOpenSyncModal: () => void;
  isDark: boolean;
  toggleDarkMode: () => void;
  totalStudents: number;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  students: Student[];
  onSelectStudent: (student: Student) => void;
  weatherData: LiveDateTimeWeather;
  syncMeta: SyncMeta;
}

const HighlightMatch: React.FC<{ text: string; query: string; className?: string }> = ({
  text,
  query,
  className = '',
}) => {
  const trimmed = query.trim();
  if (!trimmed || !text) {
    return <span className={className}>{text}</span>;
  }

  const escapedQuery = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === trimmed.toLowerCase();
        return isMatch ? (
          <mark
            key={index}
            className="bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-100 px-0.5 rounded-xs font-semibold not-italic"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </span>
  );
};

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenSyncModal,
  isDark,
  toggleDarkMode,
  totalStudents,
  language,
  setLanguage,
  t,
  searchQuery,
  onSearchChange,
  students,
  onSelectStudent,
  weatherData,
  syncMeta,
}) => {
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [isExploreSubmenuOpen, setIsExploreSubmenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSubmenuExpanded, setIsMobileSubmenuExpanded] = useState(true);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const exploreSubmenuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const isExploreTabActive = activeTab === 'geo' || activeTab === 'research';
  const isSheetConnected = Boolean(
    syncMeta.isSheetConnected || syncMeta.sheetUrl || syncMeta.workspaceSheet
  );

  // Global keyboard shortcut to focus search: '/' or 'Ctrl+K' / 'Cmd+K'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        if (e.key === 'Escape') {
          setIsSearchDropdownOpen(false);
          setIsExploreSubmenuOpen(false);
        }
        return;
      }

      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsSearchDropdownOpen(true);
      } else if (e.key === 'Escape') {
        setIsExploreSubmenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchDropdownOpen(false);
      }
      if (exploreSubmenuRef.current && !exploreSubmenuRef.current.contains(e.target as Node)) {
        setIsExploreSubmenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const quickMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    return students
      .filter((s) => {
        return (
          s.name.toLowerCase().includes(q) ||
          s.major.toLowerCase().includes(q) ||
          s.university.toLowerCase().includes(q) ||
          s.cityTurkey.toLowerCase().includes(q) ||
          s.researchFocus.toLowerCase().includes(q)
        );
      })
      .slice(0, 6);
  }, [students, searchQuery]);

  const totalMatchesCount = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return 0;
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.major.toLowerCase().includes(q) ||
        s.university.toLowerCase().includes(q) ||
        s.cityTurkey.toLowerCase().includes(q) ||
        s.researchFocus.toLowerCase().includes(q)
    ).length;
  }, [students, searchQuery]);

  const handleSelectScholar = (student: Student) => {
    setIsSearchDropdownOpen(false);
    setIsMobileSearchOpen(false);
    onSelectStudent(student);
  };

  const handleViewAllInDirectory = () => {
    setIsSearchDropdownOpen(false);
    setIsMobileSearchOpen(false);
    setActiveTab('directory');
  };

  const handleNavigate = (tab: 'dashboard' | 'directory' | 'geo' | 'research') => {
    setActiveTab(tab);
    setIsExploreSubmenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsSearchDropdownOpen(false);
      setActiveTab('directory');
    } else if (e.key === 'Escape') {
      setIsSearchDropdownOpen(false);
    }
  };

  const handleClearSearch = () => {
    onSearchChange('');
    setIsSearchDropdownOpen(false);
    inputRef.current?.focus();
  };

  return (
    <header className="sticky top-0 z-40 w-full max-w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        {/* Top Main Row */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 lg:gap-3.5 h-14 sm:h-16 min-w-0">
          {/* Zone 1: Brand Logo & Title */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink sm:shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer focus:outline-none min-w-0"
              title="Pusat Studi PPI Turki - Turkiye Scholar Hub"
            >
              <img
                src="/assets/aistudio/cropped-logo-puspitur-_69f9676d.png"
                alt="Logo Pusat Studi PPI Turki"
                className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded-lg p-0.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-sm sm:text-base font-bold font-display tracking-tight text-slate-900 dark:text-white leading-tight group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors truncate">
                  {t.appTitle}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden xl:inline leading-none mt-0.5 truncate">
                  {t.orgName}
                </span>
              </div>
            </button>
          </div>

          {/* Zone 2: Desktop Primary Nav + Submenu Dropdown (lg+) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className={`relative px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'text-red-700 dark:text-red-400 font-bold'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {activeTab === 'dashboard' && (
                <motion.span
                  layoutId="navbar-active-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-red-50 dark:bg-red-950/60"
                />
              )}
              <span className="relative z-10">{t.tabDashboard}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('directory')}
              className={`relative px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'directory'
                  ? 'text-red-700 dark:text-red-400 font-bold'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {activeTab === 'directory' && (
                <motion.span
                  layoutId="navbar-active-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-red-50 dark:bg-red-950/60"
                />
              )}
              <span className="relative z-10">{t.tabDirectory}</span>
              <span className="relative z-10 px-1.5 py-0.5 text-[10px] rounded-full bg-slate-200/80 dark:bg-slate-700 text-slate-800 dark:text-slate-200 tabular-nums font-bold">
                {totalStudents}
              </span>
            </button>

            {/* Submenu Dropdown: Pemetaan & Riset + Data */}
            <div ref={exploreSubmenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsExploreSubmenuOpen((prev) => !prev)}
                aria-expanded={isExploreSubmenuOpen}
                className={`relative px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1 ${
                  isExploreTabActive
                    ? 'text-red-700 dark:text-red-400 font-bold'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isExploreTabActive && (
                  <motion.span
                    layoutId="navbar-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-red-50 dark:bg-red-950/60"
                  />
                )}
                <span className="relative z-10">{t.navMenuExplore}</span>
                <ChevronDown
                  className={`relative z-10 w-3.5 h-3.5 transition-transform duration-150 ${
                    isExploreSubmenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
              {isExploreSubmenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl p-1.5 z-50"
                >
                  <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {t.navMenuExplore}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('geo')}
                    className={`w-full text-left px-2.5 py-2 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                      activeTab === 'geo'
                        ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {t.tabGeo}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {t.navMenuSubGeoDesc}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigate('research')}
                    className={`w-full text-left px-2.5 py-2 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                      activeTab === 'research'
                        ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <Network className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {t.tabResearch}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {t.navMenuSubResearchDesc}
                      </div>
                    </div>
                  </button>

                  <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />

                  <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {t.navMenuData}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsExploreSubmenuOpen(false);
                      onOpenSyncModal();
                    }}
                    className="w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <RefreshCw className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{t.navSyncForm}</span>
                    </span>
                    {isSheetConnected && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" title={t.syncLiveBadge} />
                    )}
                  </button>
                </motion.div>
              )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Zone 3: Persistent Search Bar (Tablet md+ and Desktop) */}
          <div
            ref={searchContainerRef}
            className="relative hidden md:block flex-1 min-w-[180px] lg:min-w-[200px] max-w-sm lg:max-w-[260px] xl:max-w-[280px] 2xl:max-w-xs"
          >
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 pointer-events-none" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setIsSearchDropdownOpen(true);
                }}
                onFocus={() => {
                  if (searchQuery.trim().length > 0) {
                    setIsSearchDropdownOpen(true);
                  }
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.quickSearchPlaceholder}
                className="w-full pl-9 pr-9 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 focus:bg-white dark:focus:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-red-600 dark:focus:border-red-500 focus:ring-1 focus:ring-red-600 dark:focus:ring-red-500 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all outline-none"
              />
              <div className="absolute right-2 flex items-center gap-1">
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded cursor-pointer"
                    title={t.clearSearchTooltip}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded shadow-2xs pointer-events-none">
                    /
                  </kbd>
                )}
              </div>
            </div>

            <AnimatePresence>
            {isSearchDropdownOpen && searchQuery.trim().length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-full left-0 right-0 min-w-[280px] mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-50"
              >
                <div className="p-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                  <span className="font-medium flex items-center gap-1.5 truncate">
                    <Sparkles className="w-3 h-3 text-red-600 dark:text-red-400 shrink-0" />
                    <span className="truncate">
                      {totalMatchesCount} {t.resultsFound.toLowerCase()} &ldquo;{searchQuery}&rdquo;
                    </span>
                  </span>
                </div>

                {quickMatches.length > 0 ? (
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 p-1">
                    {quickMatches.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSelectScholar(s)}
                        className="w-full text-left p-2 hover:bg-slate-50 dark:hover:bg-slate-800/70 rounded-lg transition-colors flex items-start gap-2.5 group cursor-pointer"
                      >
                        <div className="w-7 h-7 rounded-full bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {s.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1.5">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-red-600 dark:group-hover:text-red-400">
                              <HighlightMatch text={s.name} query={searchQuery} />
                            </h4>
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
                            <HighlightMatch text={s.major} query={searchQuery} />
                          </p>
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            <School className="w-3 h-3 shrink-0" />
                            <span className="truncate">
                              <HighlightMatch text={s.university} query={searchQuery} /> ({s.cityTurkey})
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    {t.quickSearchNoResults}
                  </div>
                )}

                {totalMatchesCount > 0 && (
                  <button
                    type="button"
                    onClick={handleViewAllInDirectory}
                    className="w-full py-2 px-3 bg-slate-50 hover:bg-red-50 dark:bg-slate-800/80 dark:hover:bg-red-950/40 text-red-700 dark:text-red-400 hover:text-red-800 font-semibold text-xs flex items-center justify-center gap-1.5 border-t border-slate-100 dark:border-slate-800 transition-colors cursor-pointer"
                  >
                    <span>
                      {t.quickSearchSeeAll} ({totalMatchesCount})
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </motion.div>
            )}
            </AnimatePresence>
          </div>

          {/* Live Clock & Weather Widget (Desktop XL+ inline) */}
          <div className="hidden xl:flex items-center shrink-0">
            <LiveWeatherClockWidget data={weatherData} t={t} compact align="right" />
          </div>

          {/* Zone 4: Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Mobile Search Icon Toggle (< md) */}
            <button
              type="button"
              onClick={() => {
                setIsMobileSearchOpen((prev) => !prev);
                if (focusTimerRef.current !== null) {
                  window.clearTimeout(focusTimerRef.current);
                }
                focusTimerRef.current = window.setTimeout(() => {
                  focusTimerRef.current = null;
                  mobileInputRef.current?.focus();
                }, 50);
              }}
              aria-label={t.navSearchToggle}
              title={t.navSearchToggle}
              className={`md:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                isMobileSearchOpen || searchQuery
                  ? 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Language Switcher (sm+ in top bar, < sm inside mobile menu) */}
            <div className="hidden sm:flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold">
              {(['id', 'en', 'tr'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-1.5 py-1 rounded-md uppercase transition-colors cursor-pointer ${
                    language === lang
                      ? 'bg-white dark:bg-slate-700 text-red-700 dark:text-red-400 shadow-xs font-bold'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Dark Mode Toggle (sm+ in top bar, < sm inside mobile menu) */}
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={t.toggleDarkMode}
              title={t.toggleDarkMode}
              className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Sync Form Icon Button (lg+ quick access) */}
            <button
              type="button"
              onClick={onOpenSyncModal}
              title={t.navSyncForm}
              className="hidden lg:inline-flex relative p-2 rounded-lg text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              {isSheetConnected && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
              )}
            </button>

            {/* Responsive Hamburger Menu Trigger (< lg: smartphones & tablets) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? t.navMenuClose : t.navMenuOpen}
              className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Sub-Strip: Weather/Clock + Live Sync Quick Status (visible < xl) */}
        <div className="xl:hidden flex flex-wrap items-center justify-between gap-2 py-1.5 border-t border-slate-100 dark:border-slate-800/80 text-[11px]">
          <div className="min-w-0 max-w-full">
            <LiveWeatherClockWidget data={weatherData} t={t} align="left" />
          </div>

          <button
            type="button"
            onClick={onOpenSyncModal}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="truncate max-w-[140px] sm:max-w-none">{t.navSyncForm}</span>
            <span className="px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700 text-[10px] font-bold tabular-nums">
              {totalStudents}
            </span>
          </button>
        </div>

        {/* Mobile Expandable Search Row (< md) */}
        {(isMobileSearchOpen || searchQuery.trim().length > 0) && (
          <div className="md:hidden py-2 border-t border-slate-100 dark:border-slate-800">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                ref={mobileInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setActiveTab('directory');
                    setIsMobileSearchOpen(false);
                  }
                }}
                placeholder={t.quickSearchPlaceholder}
                className="w-full pl-9 pr-8 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:border-red-600 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 p-1 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tablet & Smartphone Collapsible Navigation Submenu Drawer (< lg) */}
      <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg max-h-[75vh] overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 space-y-3">
            {/* Primary Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleNavigate('dashboard')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 font-bold border border-red-200 dark:border-red-900/60'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>{t.tabDashboard}</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('directory')}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  activeTab === 'directory'
                    ? 'bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-400 font-bold border border-red-200 dark:border-red-900/60'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{t.tabDirectory}</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] bg-white dark:bg-slate-700 font-bold tabular-nums">
                  {totalStudents}
                </span>
              </button>
            </div>

            {/* Accordion Submenu: Pemetaan & Riset */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <button
                type="button"
                onClick={() => setIsMobileSubmenuExpanded((prev) => !prev)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                <span>{t.navMenuExplore}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isMobileSubmenuExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isMobileSubmenuExpanded && (
                <div className="p-1.5 space-y-1 bg-white dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => handleNavigate('geo')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-start gap-2.5 cursor-pointer ${
                      activeTab === 'geo'
                        ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 font-bold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">{t.tabGeo}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.navMenuSubGeoDesc}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNavigate('research')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-start gap-2.5 cursor-pointer ${
                      activeTab === 'research'
                        ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 font-bold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Network className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">{t.tabResearch}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.navMenuSubResearchDesc}
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Data & Sync Actions */}
            <div>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenSyncModal();
                }}
                className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900/50 flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{t.navSyncForm}</span>
                </span>
                {isSheetConnected && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
              </button>
            </div>

            {/* Mobile-only Language & Theme Preferences (< sm) */}
            <div className="sm:hidden flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold">
                {(['id', 'en', 'tr'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`px-2.5 py-1 rounded-md uppercase transition-colors cursor-pointer ${
                      language === lang
                        ? 'bg-white dark:bg-slate-700 text-red-700 dark:text-red-400 shadow-xs font-bold'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleDarkMode}
                aria-label={t.toggleDarkMode}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                <span>{t.toggleDarkMode}</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
};
