import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import type { User } from 'firebase/auth';
import { Student, FilterState } from './types/student';
import {
  loadStoredStudents,
  saveStoredStudents,
  INITIAL_FILTERS,
  filterStudents,
} from './data/studentsData';
import { Navbar, SyncMeta } from './components/Navbar';
import { initAuth, googleSignIn, clearAccessToken, logout } from './services/googleAuth';
import { KpiMetrics } from './components/KpiMetrics';
import { ClusterDistributionChart } from './components/charts/ClusterDistributionChart';
import { UniversitiesRankingChart } from './components/charts/UniversitiesRankingChart';
import { GeographicTurkeyChart } from './components/charts/GeographicTurkeyChart';
import { IndonesiaOriginsChart } from './components/charts/IndonesiaOriginsChart';
import { IntakeTimelineChart } from './components/charts/IntakeTimelineChart';
import { ResearchKeywordsCloud } from './components/charts/ResearchKeywordsCloud';

const DirectoryView = lazy(() =>
  import('./components/DirectoryView').then((m) => ({ default: m.DirectoryView }))
);
const GeographicHubsView = lazy(() =>
  import('./components/GeographicHubsView').then((m) => ({ default: m.GeographicHubsView }))
);
const ResearchMatrixView = lazy(() =>
  import('./components/ResearchMatrixView').then((m) => ({ default: m.ResearchMatrixView }))
);
const StudentDetailModal = lazy(() =>
  import('./components/StudentDetailModal').then((m) => ({ default: m.StudentDetailModal }))
);
const GoogleFormSyncModal = lazy(() =>
  import('./components/GoogleFormSyncModal').then((m) => ({ default: m.GoogleFormSyncModal }))
);
import { VisitorCounterBadge } from './components/VisitorCounterBadge';
import { MethodologyDisclaimer } from './components/MethodologyDisclaimer';
import { DashboardSectionHeader } from './components/DashboardSectionHeader';
import { AcademicProfileBreakdownCard } from './components/AcademicProfileBreakdownCard';
import { ResearchCollabFinderCard } from './components/ResearchCollabFinderCard';
import {
  KpiMetricsSkeleton,
  ChartCardSkeleton,
} from './components/Skeletons';
import { useVisitorCount } from './hooks/useVisitorCount';
import { useLiveDateTimeWeather } from './hooks/useLiveDateTimeWeather';
import { Language, translations } from './i18n/translations';
import { GraduationCap, ArrowRight, BookOpen, RefreshCw, Compass, MapPin, Sparkles } from 'lucide-react';

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => loadStoredStudents());
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'directory' | 'geo' | 'research'>('dashboard');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('turkiya_app_lang') as Language) || 'id';
  });
  const [syncMeta, setSyncMeta] = useState<SyncMeta>({
    sheetUrl: '',
    isSheetConnected: false,
    workspaceSheet: null,
    lastSyncedAt: null,
    lastSyncStatus: 'idle',
    lastSyncMessage: '',
  });
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const visitorStats = useVisitorCount();
  const weatherData = useLiveDateTimeWeather(language);
  const t = translations[language];

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('turkiya_app_lang', lang);
  };

  useEffect(() => {
    const unsubscribe = initAuth((user, token) => {
      setGoogleUser(user);
      setAccessToken(token);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = useCallback(async (): Promise<string | null> => {
    const { user, token } = await googleSignIn();
    setGoogleUser(user);
    setAccessToken(token);
    return token;
  }, []);

  const handleGoogleLogout = useCallback(async (): Promise<void> => {
    await logout();
    setGoogleUser(null);
    setAccessToken(null);
  }, []);

  const handleAuthExpired = useCallback(() => {
    clearAccessToken();
    setAccessToken(null);
  }, []);

  const accessTokenRef = useRef<string | null>(accessToken);
  const workspaceSheetRef = useRef(syncMeta.workspaceSheet);
  const lastAutoSyncedKeyRef = useRef<string | null>(null);

  const fetchSharedStudents = useCallback(async (forceRefresh = false, showSkeleton = false) => {
    const startedAt = Date.now();
    if (showSkeleton) {
      setIsLoadingData(true);
    }
    try {
      const url = forceRefresh ? '/api/students?refresh=1' : '/api/students';
      const token = accessTokenRef.current;
      const res = await fetch(url, {
        cache: 'no-store',
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.ok && Array.isArray(data.students)) {
        setStudents(data.students);
        saveStoredStudents(data.students);
        setSyncMeta({
          sheetUrl: data.sheetUrl || '',
          isSheetConnected: Boolean(
            data.isSheetConnected || data.sheetUrl || data.workspaceSheet
          ),
          workspaceSheet: data.workspaceSheet || null,
          lastSyncedAt: data.lastSyncedAt || null,
          lastSyncStatus: data.lastSyncStatus || 'idle',
          lastSyncMessage: data.lastSyncMessage || '',
        });
      }
    } catch {
      // Keep current in-memory state when offline
    } finally {
      if (showSkeleton) {
        const elapsed = Date.now() - startedAt;
        const minDurationMs = 280;
        if (elapsed < minDurationMs) {
          await new Promise((resolve) => setTimeout(resolve, minDurationMs - elapsed));
        }
        setIsLoadingData(false);
      }
    }
  }, []);

  const syncConnectedWorkspaceSheet = useCallback(async (showSkeleton = false) => {
    if (!accessToken || !syncMeta.workspaceSheet?.spreadsheetId) return;
    const startedAt = Date.now();
    if (showSkeleton) {
      setIsLoadingData(true);
    }
    try {
      const resp = await fetch('/api/workspace/sheets/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          spreadsheetId: syncMeta.workspaceSheet.spreadsheetId,
          spreadsheetName: syncMeta.workspaceSheet.spreadsheetName,
          sheetTitle: syncMeta.workspaceSheet.sheetTitle,
        }),
      });
      const data = await resp.json();
      if (resp.status === 401 || data?.authError) {
        handleAuthExpired();
        return;
      }
      if (resp.ok && data?.ok && Array.isArray(data.students)) {
        setStudents(data.students);
        saveStoredStudents(data.students);
        setSyncMeta((prev) => ({
          ...prev,
          workspaceSheet: data.workspaceSheet || prev.workspaceSheet,
          lastSyncedAt: data.lastSyncedAt || prev.lastSyncedAt,
          lastSyncStatus: data.lastSyncStatus || 'ok',
          lastSyncMessage: data.lastSyncMessage || prev.lastSyncMessage,
        }));
      }
    } catch {
      // Ignore transient network errors during background sync
    } finally {
      if (showSkeleton) {
        const elapsed = Date.now() - startedAt;
        const minDurationMs = 280;
        if (elapsed < minDurationMs) {
          await new Promise((resolve) => setTimeout(resolve, minDurationMs - elapsed));
        }
        setIsLoadingData(false);
      }
    }
  }, [accessToken, syncMeta.workspaceSheet, handleAuthExpired]);

  useEffect(() => {
    accessTokenRef.current = accessToken;
    workspaceSheetRef.current = syncMeta.workspaceSheet;
  }, [accessToken, syncMeta.workspaceSheet]);

  // Refresh admin sync metadata once when signing in with Google
  useEffect(() => {
    if (accessToken) {
      void fetchSharedStudents(false, false);
    }
  }, [accessToken, fetchSharedStudents]);

  // Initial load with skeletons once on mount
  useEffect(() => {
    void fetchSharedStudents(true, true);
  }, [fetchSharedStudents]);

  // Silent background poll every 15s + on tab focus using latest refs (never triggers loading skeletons)
  useEffect(() => {
    const runBackgroundSync = () => {
      if (accessTokenRef.current && workspaceSheetRef.current?.spreadsheetId) {
        void syncConnectedWorkspaceSheet(false);
      } else {
        void fetchSharedStudents(true, false);
      }
    };

    const interval = setInterval(runBackgroundSync, 15000);
    window.addEventListener('focus', runBackgroundSync);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', runBackgroundSync);
    };
  }, [fetchSharedStudents, syncConnectedWorkspaceSheet]);

  // Sync silently once per (accessToken, spreadsheetId) pair after user authenticates with a linked workspace sheet
  useEffect(() => {
    const sheetId = syncMeta.workspaceSheet?.spreadsheetId;
    if (!accessToken || !sheetId) {
      lastAutoSyncedKeyRef.current = null;
      return;
    }
    const syncKey = `${accessToken}:${sheetId}`;
    if (lastAutoSyncedKeyRef.current === syncKey) return;
    lastAutoSyncedKeyRef.current = syncKey;
    void syncConnectedWorkspaceSheet(false);
  }, [accessToken, syncMeta.workspaceSheet?.spreadsheetId, syncConnectedWorkspaceSheet]);

  // Sync dark mode class on HTML document
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark((prev) => !prev);
  };

  const filteredStudents = filterStudents(students, filters);

  const handleSyncStudents = (updatedStudents: Student[], meta?: Partial<SyncMeta>) => {
    if (updatedStudents.length > 0) {
      setStudents(updatedStudents);
      saveStoredStudents(updatedStudents);
    }
    if (meta) {
      setSyncMeta((prev) => ({ ...prev, ...meta }));
    }
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Navbar with persistent search */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSyncModal={() => setIsSyncModalOpen(true)}
        isDark={isDark}
        toggleDarkMode={toggleDarkMode}
        totalStudents={students.length}
        language={language}
        setLanguage={handleSetLanguage}
        t={t}
        searchQuery={filters.searchQuery}
        onSearchChange={(query) => setFilters((prev) => ({ ...prev, searchQuery: query }))}
        students={students}
        onSelectStudent={(student) => setSelectedStudent(student)}
        weatherData={weatherData}
        syncMeta={syncMeta}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <AnimatePresence mode="wait">
        {/* TAB 1: DASHBOARD VIEW - HERO + 4 MAIN ANALYTICAL SECTIONS */}
        {activeTab === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
          <div className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50/70 to-red-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-red-950/25 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xs transition-colors">
            <div
              aria-hidden="true"
              className="pointer-events-none -top-16 -right-16 absolute w-64 h-64 rounded-full blur-3xl bg-red-500/8 dark:bg-red-500/10"
            />
            <div className="relative flex flex-col md:flex-row md:items-start justify-between gap-5">
              <div className="flex items-start gap-4">
                <img
                  src="/assets/aistudio/cropped-logo-puspitur-_69f9676d.png"
                  alt="Pusat Studi PPI Turki"
                  className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-xl p-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-2xs shrink-0 hidden sm:block"
                />
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-700 dark:text-red-400">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>{t.heroTag}</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display tracking-tight text-slate-900 dark:text-slate-50 text-balance max-w-4xl">
                    {t.heroTitle}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-4xl leading-relaxed">
                    {t.heroDesc}
                  </p>

                  {/* Action buttons */}
                  <div className="pt-2 flex items-center gap-3 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setActiveTab('directory')}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-red-700 hover:bg-red-800 dark:bg-red-600 dark:hover:bg-red-700 text-white shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{t.btnExploreDirectory}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-80" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsSyncModalOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-2xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                      <span>{t.btnSyncGoogleForm}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            {/* 4 Main Analysis Sections Quick-Jump Navigation Bar */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 shadow-2xs transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 shrink-0">
                <Compass className="w-4 h-4 text-red-600 dark:text-red-400" />
                <span>{t.quickJumpTitle}</span>
              </span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
                <a
                  href="#sec-rumpun-ilmu"
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-50/80 hover:bg-red-100 text-red-800 dark:bg-red-950/50 dark:hover:bg-red-900/60 dark:text-red-300 border border-red-200/80 dark:border-red-900/70 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
                >
                  <span className="font-display font-bold tabular-nums opacity-75">01</span>
                  <span>{t.jumpSec1}</span>
                </a>
                <a
                  href="#sec-geografis"
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-50/80 hover:bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:hover:bg-blue-900/60 dark:text-blue-300 border border-blue-200/80 dark:border-blue-900/70 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
                >
                  <span className="font-display font-bold tabular-nums opacity-75">02</span>
                  <span>{t.jumpSec2}</span>
                </a>
                <a
                  href="#sec-profil-akademik"
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-purple-50/80 hover:bg-purple-100 text-purple-800 dark:bg-purple-950/50 dark:hover:bg-purple-900/60 dark:text-purple-300 border border-purple-200/80 dark:border-purple-900/70 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
                >
                  <span className="font-display font-bold tabular-nums opacity-75">03</span>
                  <span>{t.jumpSec3}</span>
                </a>
                <a
                  href="#sec-kolaborasi-riset"
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50/80 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/60 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-900/70 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
                >
                  <span className="font-display font-bold tabular-nums opacity-75">04</span>
                  <span>{t.jumpSec4}</span>
                </a>
              </div>
            </div>

            {/* KPI Metrics Strip */}
            {isLoadingData ? (
              <KpiMetricsSkeleton label={t.loadingDataLabel} />
            ) : (
              <KpiMetrics
                students={filteredStudents}
                totalBaseStudents={students.length}
                onFilterDegree={(degree) => {
                  setFilters((prev) => ({
                    ...prev,
                    degree: prev.degree === degree ? 'ALL' : degree,
                  }));
                }}
                onFilterCollab={(collab) => {
                  setFilters((prev) => ({
                    ...prev,
                    readyToCollaborate: prev.readyToCollaborate === collab ? 'ALL' : collab,
                  }));
                }}
                t={t}
              />
            )}

            {/* BAGIAN 1: PEMETAAN RUMPUN BIDANG ILMU */}
            <motion.section
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 pt-2"
            >
              <DashboardSectionHeader
                id="sec-rumpun-ilmu"
                number={1}
                title={t.section1Title}
                description={t.section1Desc}
                badgeText={t.section1Badge}
                accentColor="red"
                icon={<BookOpen className="w-4 h-4 text-red-600 dark:text-red-400" />}
                action={
                  filters.disciplineCluster !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, disciplineCluster: 'ALL' }))}
                      className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                    >
                      {t.allClusters}
                    </button>
                  )
                }
              />
              <div className="grid grid-cols-1 gap-6">
                {isLoadingData ? (
                  <ChartCardSkeleton variant="horizontal-bars" label={t.loadingDataLabel} />
                ) : (
                  <ClusterDistributionChart
                    students={filteredStudents}
                    selectedCluster={filters.disciplineCluster}
                    onSelectCluster={(cl) =>
                      setFilters((prev) => ({ ...prev, disciplineCluster: cl }))
                    }
                    t={t}
                  />
                )}
              </div>
            </motion.section>

            {/* BAGIAN 2: PERSEBARAN GEOGRAFIS MAHASISWA */}
            <motion.section
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"
            >
              <DashboardSectionHeader
                id="sec-geografis"
                number={2}
                title={t.section2Title}
                description={t.section2Desc}
                badgeText={t.section2Badge}
                accentColor="blue"
                icon={<MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />}
                action={
                  (filters.cityTurkey !== 'ALL' || filters.university !== 'ALL') && (
                    <button
                      type="button"
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          cityTurkey: 'ALL',
                          university: 'ALL',
                        }))
                      }
                      className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      {t.resetAllFilters}
                    </button>
                  )
                }
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6">
                  {isLoadingData ? (
                    <ChartCardSkeleton variant="horizontal-bars" label={t.loadingDataLabel} />
                  ) : (
                    <UniversitiesRankingChart
                      students={filteredStudents}
                      selectedUniversity={filters.university}
                      selectedCity={filters.cityTurkey}
                      onSelectUniversity={(u) =>
                        setFilters((prev) => ({ ...prev, university: u }))
                      }
                      t={t}
                    />
                  )}
                </div>
                <div className="lg:col-span-6">
                  {isLoadingData ? (
                    <ChartCardSkeleton variant="map" label={t.loadingDataLabel} />
                  ) : (
                    <GeographicTurkeyChart
                      students={filteredStudents}
                      selectedCity={filters.cityTurkey}
                      onSelectCity={(c) =>
                        setFilters((prev) => ({ ...prev, cityTurkey: c }))
                      }
                      t={t}
                    />
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {isLoadingData ? (
                  <ChartCardSkeleton variant="horizontal-bars" label={t.loadingDataLabel} />
                ) : (
                  <IndonesiaOriginsChart
                    students={filteredStudents}
                    selectedProvince={filters.provinceOrigin}
                    onSelectProvince={(p) =>
                      setFilters((prev) => ({ ...prev, provinceOrigin: p }))
                    }
                    t={t}
                  />
                )}
              </div>
            </motion.section>

            {/* BAGIAN 3: PROFIL AKADEMIK MAHASISWA */}
            <motion.section
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"
            >
              <DashboardSectionHeader
                id="sec-profil-akademik"
                number={3}
                title={t.section3Title}
                description={t.section3Desc}
                badgeText={t.section3Badge}
                accentColor="purple"
                icon={<GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
                action={
                  (filters.degree !== 'ALL' || filters.intakeYear !== 'ALL') && (
                    <button
                      type="button"
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          degree: 'ALL',
                          intakeYear: 'ALL',
                        }))
                      }
                      className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
                    >
                      {t.resetAllFilters}
                    </button>
                  )
                }
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6">
                  {isLoadingData ? (
                    <ChartCardSkeleton variant="vertical-columns" label={t.loadingDataLabel} />
                  ) : (
                    <AcademicProfileBreakdownCard
                      students={filteredStudents}
                      t={t}
                      selectedDegree={filters.degree}
                      onFilterDegree={(degree) =>
                        setFilters((prev) => ({
                          ...prev,
                          degree: prev.degree === degree ? 'ALL' : degree,
                        }))
                      }
                    />
                  )}
                </div>
                <div className="lg:col-span-6">
                  {isLoadingData ? (
                    <ChartCardSkeleton variant="vertical-columns" label={t.loadingDataLabel} />
                  ) : (
                    <IntakeTimelineChart
                      students={filterStudents(students, { ...filters, intakeYear: 'ALL' })}
                      selectedYear={filters.intakeYear}
                      onSelectYear={(y) =>
                        setFilters((prev) => ({ ...prev, intakeYear: y }))
                      }
                      t={t}
                    />
                  )}
                </div>
              </div>
            </motion.section>

            {/* BAGIAN 4: POTENSI JEJARING DAN KOLABORASI RISET */}
            <motion.section
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"
            >
              <DashboardSectionHeader
                id="sec-kolaborasi-riset"
                number={4}
                title={t.section4Title}
                description={t.section4Desc}
                badgeText={t.section4Badge}
                accentColor="emerald"
                icon={<Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                action={
                  ((filters.selectedKeyword !== '' && filters.selectedKeyword !== 'ALL') ||
                    filters.readyToCollaborate !== 'ALL') && (
                    <button
                      type="button"
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          selectedKeyword: '',
                          readyToCollaborate: 'ALL',
                        }))
                      }
                      className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      {t.resetAllFilters}
                    </button>
                  )
                }
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6">
                  {isLoadingData ? (
                    <ChartCardSkeleton variant="tags" label={t.loadingDataLabel} />
                  ) : (
                    <ResearchKeywordsCloud
                      students={filteredStudents}
                      selectedKeyword={filters.selectedKeyword}
                      onSelectKeyword={(kw) =>
                        setFilters((prev) => ({ ...prev, selectedKeyword: kw }))
                      }
                      t={t}
                    />
                  )}
                </div>
                <div className="lg:col-span-6">
                  {isLoadingData ? (
                    <ChartCardSkeleton variant="horizontal-bars" label={t.loadingDataLabel} />
                  ) : (
                    <ResearchCollabFinderCard
                      students={students}
                      onSelectStudent={(student) => setSelectedStudent(student)}
                      onOpenDirectoryWithCluster={(cluster) => {
                        setFilters((prev) => ({
                          ...prev,
                          disciplineCluster: cluster,
                          readyToCollaborate: 'YES',
                        }));
                        setActiveTab('directory');
                      }}
                      t={t}
                    />
                  )}
                </div>
              </div>
            </motion.section>

            {/* Methodological Note (Keterangan Metodologis / Tentang Data) */}
            <MethodologyDisclaimer t={t} />
          </div>
          </motion.div>
        )}

        {/* TAB 2: DIRECTORY & DATABASE VIEW */}
        {activeTab === 'directory' && (
          <motion.div
            key="directory"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={<KpiMetricsSkeleton label={t.loadingDataLabel} />}>
              <DirectoryView
                students={filteredStudents}
                allStudents={students}
                filters={filters}
                setFilters={setFilters}
                onSelectStudent={(s) => setSelectedStudent(s)}
                onResetFilters={handleResetFilters}
                isLoading={isLoadingData}
                t={t}
              />
            </Suspense>
          </motion.div>
        )}

        {/* TAB 3: GEOGRAPHIC ANALYSIS VIEW */}
        {activeTab === 'geo' && (
          <motion.div
            key="geo"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={<ChartCardSkeleton variant="map" label={t.loadingDataLabel} />}>
              <GeographicHubsView
                students={filteredStudents}
                onSelectStudent={(s) => setSelectedStudent(s)}
                t={t}
              />
            </Suspense>
          </motion.div>
        )}

        {/* TAB 4: RESEARCH COLLABORATION MATRIX VIEW */}
        {activeTab === 'research' && (
          <motion.div
            key="research"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={<ChartCardSkeleton variant="tags" label={t.loadingDataLabel} />}>
              <ResearchMatrixView
                students={filteredStudents}
                onSelectStudent={(s) => setSelectedStudent(s)}
                t={t}
              />
            </Suspense>
          </motion.div>
        )}
        </AnimatePresence>
      </main>

      {/* Footer with Visitor Counter & Institution Credentials */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors py-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/aistudio/cropped-logo-puspitur-_69f9676d.png"
              alt="Pusat Studi PPI Turki"
              className="w-5 h-5 object-contain rounded-xs"
            />
            <span className="font-medium">{t.footerText}</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <VisitorCounterBadge stats={visitorStats} t={t} />
            <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
              <span>{t.footerEntries}: {students.length} {t.studentsUnit}</span>
              <span aria-hidden="true">·</span>
              <span>{t.postgraduateDegreeProgram}</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <Suspense fallback={null}>
        <StudentDetailModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
          t={t}
        />

        {isSyncModalOpen && (
          <GoogleFormSyncModal
            isOpen={isSyncModalOpen}
            onClose={() => setIsSyncModalOpen(false)}
            onSyncStudents={handleSyncStudents}
            currentStudents={students}
            syncMeta={syncMeta}
            t={t}
            googleUser={googleUser}
            accessToken={accessToken}
            onGoogleSignIn={handleGoogleSignIn}
            onGoogleLogout={handleGoogleLogout}
            onAuthExpired={handleAuthExpired}
          />
        )}
      </Suspense>
    </div>
    </MotionConfig>
  );
}
