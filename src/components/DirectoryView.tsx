import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student, FilterState } from '../types/student';
import { INITIAL_FILTERS } from '../data/studentsData';
import {
  Search,
  Filter,
  Download,
  Grid,
  List,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  RotateCcw,
  Building2,
  MapPin,
  X,
  History,
  Trash2,
  Users,
  RefreshCw,
} from 'lucide-react';
import { Translations, translateCluster, translateGender } from '../i18n/translations';
import { ResearchTooltip } from './ResearchTooltip';
import { DashboardSectionHeader } from './DashboardSectionHeader';
import { DirectoryStudentCardSkeleton, DirectoryTableSkeleton } from './Skeletons';

interface DirectoryViewProps {
  students: Student[];
  allStudents: Student[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onSelectStudent: (student: Student) => void;
  onResetFilters: () => void;
  isLoading?: boolean;
  onRefreshData?: () => void;
  t: Translations;
}

interface HighlightMatchProps {
  text: string;
  query: string;
  className?: string;
}

const HighlightMatch: React.FC<HighlightMatchProps> = ({ text, query, className = '' }) => {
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
            className="bg-amber-200/80 dark:bg-amber-800/70 text-amber-950 dark:text-amber-50 px-0.5 rounded-xs font-semibold not-italic"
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

interface RecentSearchEntry {
  id: string;
  filters: FilterState;
  timestamp: number;
}

const RECENT_SEARCHES_KEY = 'turkiye_scholar_recent_searches_v1';
const MAX_RECENT_SEARCHES = 8;

function normalizeFilterSnapshot(f: FilterState): FilterState {
  return {
    ...INITIAL_FILTERS,
    ...f,
    searchQuery: f.searchQuery.trim(),
    selectedKeyword: f.selectedKeyword === 'ALL' ? '' : f.selectedKeyword.trim(),
  };
}

function getFilterSignature(f: FilterState): string {
  const n = normalizeFilterSnapshot(f);
  return JSON.stringify([
    n.searchQuery.toLowerCase(),
    n.degree,
    n.disciplineCluster,
    n.cityTurkey,
    n.university,
    n.provinceOrigin,
    n.intakeYear,
    n.gender,
    n.readyToCollaborate,
    n.selectedKeyword.toLowerCase(),
  ]);
}

function isRecordableFilterState(f: FilterState, requireLongerQuery = true): boolean {
  const n = normalizeFilterSnapshot(f);
  const hasDropdownOrChip =
    n.degree !== 'ALL' ||
    n.disciplineCluster !== 'ALL' ||
    n.cityTurkey !== 'ALL' ||
    n.university !== 'ALL' ||
    n.provinceOrigin !== 'ALL' ||
    n.intakeYear !== 'ALL' ||
    n.gender !== 'ALL' ||
    n.readyToCollaborate !== 'ALL' ||
    n.selectedKeyword !== '';

  if (hasDropdownOrChip) return true;
  return requireLongerQuery ? n.searchQuery.length >= 2 : n.searchQuery.length >= 1;
}

function loadRecentSearches(): RecentSearchEntry[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is RecentSearchEntry =>
          item &&
          typeof item.id === 'string' &&
          typeof item.timestamp === 'number' &&
          item.filters &&
          typeof item.filters === 'object'
      )
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

export const DirectoryView: React.FC<DirectoryViewProps> = ({
  students,
  allStudents,
  filters,
  setFilters,
  onSelectStudent,
  onResetFilters,
  isLoading = false,
  onRefreshData,
  t,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [sortField, setSortField] = useState<'recent' | keyof Student>('recent');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [recentSearches, setRecentSearches] = useState<RecentSearchEntry[]>(loadRecentSearches);
  const itemsPerPage = viewMode === 'grid' ? 12 : 20;

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recentSearches));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentSearches]);

  const recordRecentSearch = useCallback((snapshot: FilterState, immediate = false) => {
    if (!isRecordableFilterState(snapshot, !immediate)) return;
    const normalized = normalizeFilterSnapshot(snapshot);
    const sig = getFilterSignature(normalized);

    setRecentSearches((prev) => {
      if (prev.length > 0 && prev[0].id === sig) {
        return prev;
      }
      const nextEntry: RecentSearchEntry = {
        id: sig,
        filters: normalized,
        timestamp: Date.now(),
      };
      const filtered = prev.filter((item) => item.id !== sig);
      return [nextEntry, ...filtered].slice(0, MAX_RECENT_SEARCHES);
    });
  }, []);

  useEffect(() => {
    if (!isRecordableFilterState(filters, true)) return;
    const timer = window.setTimeout(() => {
      recordRecentSearch(filters, false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [filters, recordRecentSearch]);

  const handleApplyRecentSearch = (entry: RecentSearchEntry) => {
    setFilters({ ...INITIAL_FILTERS, ...entry.filters });
    setCurrentPage(1);
    setRecentSearches((prev) => {
      const updated: RecentSearchEntry = { ...entry, timestamp: Date.now() };
      return [updated, ...prev.filter((item) => item.id !== entry.id)].slice(0, MAX_RECENT_SEARCHES);
    });
  };

  const handleRemoveRecentSearch = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setRecentSearches((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
  };

  const currentFilterSignature = useMemo(() => getFilterSignature(filters), [filters]);

  const formatRecentSearchParts = useCallback(
    (f: FilterState): string[] => {
      const parts: string[] = [];
      if (f.searchQuery.trim()) parts.push(`"${f.searchQuery.trim()}"`);
      if (f.cityTurkey !== 'ALL') parts.push(f.cityTurkey);
      if (f.university !== 'ALL') parts.push(f.university);
      if (f.degree !== 'ALL') parts.push(f.degree);
      if (f.disciplineCluster !== 'ALL') parts.push(translateCluster(f.disciplineCluster, t));
      if (f.provinceOrigin !== 'ALL') parts.push(f.provinceOrigin);
      if (f.intakeYear !== 'ALL') parts.push(f.intakeYear);
      if (f.gender !== 'ALL') parts.push(translateGender(f.gender, t));
      if (f.readyToCollaborate !== 'ALL') {
        parts.push(f.readyToCollaborate === 'YES' ? t.collabYes : t.collabNo);
      }
      if (f.selectedKeyword && f.selectedKeyword !== 'ALL') {
        parts.push(`#${f.selectedKeyword}`);
      }
      return parts;
    },
    [t]
  );

  // Extract distinct filter options with scholar counts from base dataset
  const cityCounts = useMemo(() => {
    const counts = new Map<string, number>();
    allStudents.forEach((s) => {
      if (s.cityTurkey) {
        counts.set(s.cityTurkey, (counts.get(s.cityTurkey) || 0) + 1);
      }
    });
    return counts;
  }, [allStudents]);

  const distinctCitiesTurkey = useMemo(() => {
    return Array.from(cityCounts.keys()).sort((a, b) => a.localeCompare(b));
  }, [cityCounts]);

  const universityCounts = useMemo(() => {
    const counts = new Map<string, number>();
    allStudents.forEach((s) => {
      if (filters.cityTurkey !== 'ALL' && s.cityTurkey !== filters.cityTurkey) return;
      if (s.university) {
        counts.set(s.university, (counts.get(s.university) || 0) + 1);
      }
    });
    return counts;
  }, [allStudents, filters.cityTurkey]);

  const distinctUniversities = useMemo(() => {
    return Array.from(universityCounts.keys()).sort((a, b) => a.localeCompare(b));
  }, [universityCounts]);

  const distinctProvinces = useMemo(() => {
    return Array.from(new Set(allStudents.map((s) => s.provinceOrigin).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [allStudents]);

  const distinctClusters = useMemo(() => {
    return Array.from(new Set(allStudents.map((s) => s.disciplineCluster).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b)
    );
  }, [allStudents]);

  // Sort students (default: newest entries first so newly synced sheet rows appear at top)
  const sortedStudents = useMemo(() => {
    if (sortField === 'recent') {
      return [...students].reverse();
    }
    return [...students].sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sortAsc ? valA - valB : valB - valA;
      }
      return 0;
    });
  }, [students, sortField, sortAsc]);

  // Pagination
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const totalPages = Math.ceil(sortedStudents.length / itemsPerPage) || 1;
  const safePage = Math.min(currentPage, totalPages);
  const paginatedStudents = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return sortedStudents.slice(start, start + itemsPerPage);
  }, [sortedStudents, safePage, itemsPerPage]);

  const handleSort = (field: keyof Student) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  // CSV Export
  const handleExportCSV = () => {
    if (students.length === 0) return;
    const headers = [
      'ID',
      t.colName,
      t.addEmail,
      t.addGender,
      t.colDegree,
      t.colYear,
      t.colMajor,
      t.addFaculty,
      t.colUniv,
      t.colCity,
      t.addCluster,
      t.addCityID,
      t.colProvince,
      t.modalResearchFocus,
      t.filterCollab,
      'Google Scholar',
      'LinkedIn',
      'ORCID/Website',
    ];

    const escapeCsv = (str: string | number | boolean | null | undefined) => {
      if (str === null || str === undefined) return '""';
      const s = String(str).replace(/"/g, '""');
      return `"${s}"`;
    };

    const rows = students.map((s) => [
      escapeCsv(s.id),
      escapeCsv(s.name),
      escapeCsv(s.email),
      escapeCsv(translateGender(s.gender, t)),
      escapeCsv(s.degree),
      escapeCsv(s.intakeYear),
      escapeCsv(s.major),
      escapeCsv(s.faculty),
      escapeCsv(s.university),
      escapeCsv(s.cityTurkey),
      escapeCsv(translateCluster(s.disciplineCluster, t)),
      escapeCsv(s.cityOrigin),
      escapeCsv(s.provinceOrigin),
      escapeCsv(s.researchFocus),
      escapeCsv(s.readyToCollaborate ? t.yesLabel : t.noLabel),
      escapeCsv(s.googleScholar || ''),
      escapeCsv(s.linkedin || ''),
      escapeCsv(s.academicWeb || ''),
    ]);

    const csvBody = '\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvBody], { type: 'text/csv;charset=utf-8;' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', objectUrl);
    link.setAttribute('download', `Mahasiswa_Indonesia_Turki_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  };

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.degree !== 'ALL' ||
    filters.disciplineCluster !== 'ALL' ||
    filters.cityTurkey !== 'ALL' ||
    filters.provinceOrigin !== 'ALL' ||
    filters.university !== 'ALL' ||
    filters.intakeYear !== 'ALL' ||
    filters.gender !== 'ALL' ||
    filters.readyToCollaborate !== 'ALL' ||
    (filters.selectedKeyword !== '' && filters.selectedKeyword !== 'ALL');

  return (
    <div className="space-y-5">
      <DashboardSectionHeader
        title={t.tabDirectory}
        description={t.appSubtitle}
        badgeText={`${allStudents.length} ${t.totalRegistered}`}
        accentColor="red"
        icon={<Users className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />}
      />

      {/* Search & Filter Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 transition-colors">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
                setCurrentPage(1);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  recordRecentSearch(filters, true);
                }
              }}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-24 py-2 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
            />
            {filters.searchQuery && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <span className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-950/80 px-2 py-0.5 rounded font-semibold tabular-nums border border-amber-200/80 dark:border-amber-800/80">
                  {students.length} {t.matchesCount}
                </span>
                <button
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                  className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-medium cursor-pointer"
                >
                  {t.btnClear}
                </button>
              </div>
            )}
          </div>

          {/* Quick Toolbar Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {/* View Switcher */}
            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                }`}
                title={t.viewModeGrid}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-md transition-colors ${
                  viewMode === 'table'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                }`}
                title={t.viewModeTable}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {/* Refresh Data Button */}
            {onRefreshData && (
              <button
                type="button"
                onClick={onRefreshData}
                disabled={isLoading}
                title={t.refreshDataBtn}
                aria-label={t.refreshDataBtn}
                className="flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:cursor-wait"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin motion-reduce:animate-none' : ''}`} />
                <span className="hidden sm:inline">{t.refreshDataBtn}</span>
              </button>
            )}

            {/* CSV Export Button */}
            <button
              type="button"
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t.btnExportCsv} ({students.length})</span>
            </button>
          </div>
        </div>

        {/* Dropdown Filters Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
          {/* Filter Jenjang */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.filterDegree}
            </label>
            <select
              value={filters.degree}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, degree: e.target.value as any }));
                setCurrentPage(1);
              }}
              className="w-full p-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200"
            >
              <option value="ALL">{t.allDegrees}</option>
              <option value="S3">{t.degreeDoctoralShort}</option>
              <option value="S2">{t.degreeMasterShort}</option>
            </select>
          </div>

          {/* Filter Rumpun Ilmu */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.filterCluster}
            </label>
            <select
              value={filters.disciplineCluster}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, disciplineCluster: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full p-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 truncate"
            >
              <option value="ALL">{t.allClusters}</option>
              {distinctClusters.map((cl) => (
                <option key={cl} value={cl}>
                  {translateCluster(cl, t)}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Kota di Turki */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.filterCityTR}
            </label>
            <select
              value={filters.cityTurkey}
              onChange={(e) => {
                const nextCity = e.target.value;
                setFilters((prev) => {
                  const hasValidUniv =
                    nextCity === 'ALL' ||
                    prev.university === 'ALL' ||
                    allStudents.some(
                      (s) => s.cityTurkey === nextCity && s.university === prev.university
                    );
                  return {
                    ...prev,
                    cityTurkey: nextCity,
                    university: hasValidUniv ? prev.university : 'ALL',
                  };
                });
                setCurrentPage(1);
              }}
              className="w-full p-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200"
            >
              <option value="ALL">{t.allCities}</option>
              {distinctCitiesTurkey.map((c) => (
                <option key={c} value={c}>
                  {c} ({cityCounts.get(c) || 0})
                </option>
              ))}
            </select>
          </div>

          {/* Filter Universitas */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.filterUnivTR}
            </label>
            <select
              value={filters.university}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, university: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full p-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 truncate"
            >
              <option value="ALL">{t.allUniversities}</option>
              {distinctUniversities.map((u) => (
                <option key={u} value={u}>
                  {u} ({universityCounts.get(u) || 0})
                </option>
              ))}
            </select>
          </div>

          {/* Filter Provinsi Asal */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.filterProvID}
            </label>
            <select
              value={filters.provinceOrigin}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, provinceOrigin: e.target.value }));
                setCurrentPage(1);
              }}
              className="w-full p-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200 truncate"
            >
              <option value="ALL">{t.allProvinces}</option>
              {distinctProvinces.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Kolaborasi */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              {t.filterCollab}
            </label>
            <select
              value={filters.readyToCollaborate}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, readyToCollaborate: e.target.value as any }));
                setCurrentPage(1);
              }}
              className="w-full p-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-slate-800 dark:text-slate-200"
            >
              <option value="ALL">{t.allCollabStatus}</option>
              <option value="YES">{t.collabYes}</option>
              <option value="NO">{t.collabNo}</option>
            </select>
          </div>
        </div>

        {/* Active Filter Indicators & Reset */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 flex-wrap mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">{t.activeFilterLabel}</span>
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <span>"{filters.searchQuery}"</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.degree !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, degree: 'ALL' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-300 cursor-pointer"
              >
                <span>{filters.degree}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.disciplineCluster !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, disciplineCluster: 'ALL' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/50 text-blue-800 dark:text-blue-300 cursor-pointer"
              >
                <span>{translateCluster(filters.disciplineCluster, t)}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.cityTurkey !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, cityTurkey: 'ALL' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/50 text-red-800 dark:text-red-300 cursor-pointer"
              >
                <MapPin className="w-3 h-3" />
                <span>{filters.cityTurkey}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.university !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, university: 'ALL' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/50 text-indigo-800 dark:text-indigo-300 cursor-pointer"
              >
                <Building2 className="w-3 h-3" />
                <span>{filters.university}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.provinceOrigin !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, provinceOrigin: 'ALL' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 cursor-pointer"
              >
                <span>{filters.provinceOrigin}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.gender !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, gender: 'ALL' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <span>{translateGender(filters.gender, t)}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.readyToCollaborate !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, readyToCollaborate: 'ALL' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/40 dark:hover:bg-teal-900/50 text-teal-800 dark:text-teal-300 cursor-pointer"
              >
                <span>{filters.readyToCollaborate === 'YES' ? t.collabYes : t.collabNo}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            {filters.selectedKeyword && filters.selectedKeyword !== 'ALL' && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, selectedKeyword: '' }))}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/50 text-purple-800 dark:text-purple-300 cursor-pointer"
              >
                <span>#{filters.selectedKeyword}</span>
                <X className="w-3 h-3 opacity-70" />
              </button>
            )}
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 hover:underline font-semibold ml-auto cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t.resetAllFilters}</span>
            </button>
          </div>
        )}

        {/* Recent Searches Strip */}
        {recentSearches.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-medium shrink-0">
              <History className="w-3.5 h-3.5" />
              <span>{t.recentSearchesLabel}</span>
            </span>
            <div className="flex items-center gap-1.5 flex-wrap flex-1 min-w-0">
              {recentSearches.map((entry) => {
                const parts = formatRecentSearchParts(entry.filters);
                if (parts.length === 0) return null;
                const label = parts.join(' · ');
                const isCurrent = entry.id === currentFilterSignature;
                return (
                  <div
                    key={entry.id}
                    className={`inline-flex items-center rounded-md border text-[11px] transition-colors max-w-[260px] ${
                      isCurrent
                        ? 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-800 dark:text-red-200 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/80'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleApplyRecentSearch(entry)}
                      title={label}
                      className="px-2 py-1 truncate text-left cursor-pointer"
                    >
                      {label}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleRemoveRecentSearch(e, entry.id)}
                      title={t.removeRecentSearch}
                      aria-label={t.removeRecentSearch}
                      className="pr-1.5 pl-0.5 py-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-100 cursor-pointer shrink-0"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleClearRecentSearches}
              className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 font-medium ml-auto shrink-0 cursor-pointer transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              <span>{t.clearRecentSearches}</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
        {isLoading ? (
          <>
            <span className="inline-block h-3.5 w-40 rounded bg-slate-200/85 dark:bg-slate-800 animate-pulse motion-reduce:animate-none" />
            <span className="inline-block h-3.5 w-20 rounded bg-slate-200/85 dark:bg-slate-800 animate-pulse motion-reduce:animate-none" />
          </>
        ) : (
          <>
            <span>
              {t.resultsFound} <strong className="text-slate-900 dark:text-white tabular-nums">{sortedStudents.length}</strong> {t.studentsUnit}
            </span>
            <span>
              {t.pageOf} {safePage} / {totalPages}
            </span>
          </>
        )}
      </div>

      {/* Empty State */}
      {!isLoading && sortedStudents.length === 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center transition-colors">
          <Filter className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
            {t.emptyResultsTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-4">
            {t.emptyResultsDesc}
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-4 py-2 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-lg transition-colors cursor-pointer"
          >
            {t.resetAllFilters}
          </button>
        </div>
      )}

      {/* Grid View Mode */}
      {viewMode === 'grid' && isLoading && (
        <DirectoryStudentCardSkeleton count={9} label={t.loadingDataLabel} />
      )}
      {viewMode === 'grid' && !isLoading && sortedStudents.length > 0 && (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
          {paginatedStudents.map((s, idx) => (
            <motion.div
              key={s.id}
              layout="position"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18, delay: Math.min(idx, 8) * 0.015, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectStudent(s)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 rounded-xl p-4 transition-colors hover:shadow-md cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Header row: initials & degree */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 shadow-xs ${
                        s.degree === 'S3'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                      }`}
                    >
                      {s.degree}
                    </div>
                    <div className="min-w-0">
                      {/* Hover Tooltip on student name */}
                      <ResearchTooltip student={s} t={t}>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors cursor-help hover:underline decoration-slate-300 dark:decoration-slate-600 underline-offset-2">
                          <HighlightMatch text={s.name} query={filters.searchQuery} />
                        </h4>
                      </ResearchTooltip>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        <HighlightMatch text={s.major} query={filters.searchQuery} />
                      </p>
                    </div>
                  </div>

                  {s.readyToCollaborate && (
                    <span
                      title={t.tooltipReadyCollab}
                      className="shrink-0 p-1 rounded-md text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* University and city */}
                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 mb-3">
                  <div className="flex items-center gap-1.5 truncate">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate font-medium">
                      <HighlightMatch text={s.university} query={filters.searchQuery} />
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                    <span>
                      <HighlightMatch text={s.cityTurkey} query={filters.searchQuery} />, Türkiye
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {s.cityOrigin ? (
                        <>
                          <HighlightMatch text={s.cityOrigin} query={filters.searchQuery} />
                          {', '}
                        </>
                      ) : null}
                      <HighlightMatch text={s.provinceOrigin} query={filters.searchQuery} />
                    </span>
                  </div>
                </div>

                {/* Research Focus preview */}
                <div className="p-2 rounded bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">{t.researchLabelShort}: </span>
                  <HighlightMatch text={s.researchFocus || s.major} query={filters.searchQuery} />
                </div>
              </div>

              {/* Card Footer: Metadata line */}
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>{t.intakeCohort} {s.intakeYear}</span>
                <span className="font-semibold text-red-700 dark:text-red-400 group-hover:underline">
                  {t.viewProfile} →
                </span>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Table View Mode */}
      {viewMode === 'table' && isLoading && (
        <DirectoryTableSkeleton rows={8} label={t.loadingDataLabel} />
      )}
      {viewMode === 'table' && !isLoading && sortedStudents.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-colors shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold">
                  <th
                    onClick={() => handleSort('name')}
                    className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.colName}
                  </th>
                  <th
                    onClick={() => handleSort('degree')}
                    className="py-3 px-3 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.colDegree}
                  </th>
                  <th
                    onClick={() => handleSort('major')}
                    className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.colMajor}
                  </th>
                  <th
                    onClick={() => handleSort('university')}
                    className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.colUniv}
                  </th>
                  <th
                    onClick={() => handleSort('cityTurkey')}
                    className="py-3 px-3 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.colCity}
                  </th>
                  <th
                    onClick={() => handleSort('provinceOrigin')}
                    className="py-3 px-3 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.colProvince}
                  </th>
                  <th
                    onClick={() => handleSort('intakeYear')}
                    className="py-3 px-2 text-center cursor-pointer hover:text-slate-900 dark:hover:text-white"
                  >
                    {t.colYear}
                  </th>
                  <th className="py-3 px-3 text-right">{t.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
                {paginatedStudents.map((s) => (
                  <motion.tr
                    key={s.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.14 }}
                    onClick={() => onSelectStudent(s)}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                      <ResearchTooltip student={s} t={t}>
                        <span className="cursor-help hover:text-red-600 dark:hover:text-red-400 transition-colors hover:underline underline-offset-2">
                          <HighlightMatch text={s.name} query={filters.searchQuery} />
                        </span>
                      </ResearchTooltip>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`font-bold tabular-nums ${
                          s.degree === 'S3'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-blue-600 dark:text-blue-400'
                        }`}
                      >
                        {s.degree}
                      </span>
                    </td>
                    <td className="py-3 px-4 max-w-[200px] truncate" title={s.major}>
                      <HighlightMatch text={s.major} query={filters.searchQuery} />
                    </td>
                    <td className="py-3 px-4 max-w-[220px] truncate" title={s.university}>
                      <HighlightMatch text={s.university} query={filters.searchQuery} />
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <HighlightMatch text={s.cityTurkey} query={filters.searchQuery} />
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <HighlightMatch text={s.provinceOrigin} query={filters.searchQuery} />
                    </td>
                    <td className="py-3 px-2 text-center tabular-nums">{s.intakeYear}</td>
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectStudent(s);
                        }}
                        className="px-2.5 py-1 text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded transition-colors"
                      >
                        {t.btnDetail}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination Bar */}
      {!isLoading && totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, Math.min(p, totalPages) - 1))}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{t.btnPrevious}</span>
          </button>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t.pageOf} <span className="font-semibold text-slate-900 dark:text-white tabular-nums">{safePage}</span> / <span className="tabular-nums">{totalPages}</span>
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <span>{t.btnNext}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
