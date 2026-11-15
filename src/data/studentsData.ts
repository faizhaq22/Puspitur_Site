import initialStudentsRaw from './students.json';
import { Student, FilterState } from '../types/student';

const STORAGE_KEY = 'turkiya_students_custom_data_v2';

export const initialStudents: Student[] = initialStudentsRaw as Student[];

export function loadStoredStudents(): Student[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length >= initialStudents.length) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse localStorage data', e);
  }
  return initialStudents;
}

export function saveStoredStudents(students: Student[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
}

export function resetToDefaultData(): Student[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to reset storage', e);
  }
  return initialStudents;
}

export const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  degree: 'ALL',
  disciplineCluster: 'ALL',
  cityTurkey: 'ALL',
  provinceOrigin: 'ALL',
  university: 'ALL',
  intakeYear: 'ALL',
  gender: 'ALL',
  readyToCollaborate: 'ALL',
  selectedKeyword: '',
};

export function filterStudents(students: Student[], filters: FilterState): Student[] {
  return students.filter((item) => {
    // Search query matches name, major, university, city, province, research focus
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase();
      const match =
        item.name.toLowerCase().includes(q) ||
        item.major.toLowerCase().includes(q) ||
        item.university.toLowerCase().includes(q) ||
        item.cityTurkey.toLowerCase().includes(q) ||
        item.provinceOrigin.toLowerCase().includes(q) ||
        item.cityOrigin.toLowerCase().includes(q) ||
        item.researchFocus.toLowerCase().includes(q) ||
        item.keywords.some((kw) => kw.toLowerCase().includes(q));
      if (!match) return false;
    }

    if (filters.degree !== 'ALL' && item.degree !== filters.degree) {
      return false;
    }

    if (filters.disciplineCluster !== 'ALL' && item.disciplineCluster !== filters.disciplineCluster) {
      return false;
    }

    if (filters.cityTurkey !== 'ALL' && item.cityTurkey !== filters.cityTurkey) {
      return false;
    }

    if (filters.provinceOrigin !== 'ALL' && item.provinceOrigin !== filters.provinceOrigin) {
      return false;
    }

    if (filters.university !== 'ALL' && item.university !== filters.university) {
      return false;
    }

    if (filters.intakeYear !== 'ALL' && String(item.intakeYear) !== filters.intakeYear) {
      return false;
    }

    if (filters.gender !== 'ALL' && item.gender !== filters.gender) {
      return false;
    }

    if (filters.readyToCollaborate === 'YES' && !item.readyToCollaborate) {
      return false;
    }
    if (filters.readyToCollaborate === 'NO' && item.readyToCollaborate) {
      return false;
    }

    if (filters.selectedKeyword && filters.selectedKeyword !== 'ALL') {
      const kwMatch = item.keywords.some(
        (k) => k.toLowerCase() === filters.selectedKeyword.toLowerCase()
      ) || item.researchFocus.toLowerCase().includes(filters.selectedKeyword.toLowerCase());
      if (!kwMatch) return false;
    }

    return true;
  });
}
