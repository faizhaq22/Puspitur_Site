export type DegreeLevel = 'S2' | 'S3';
export type Gender = 'Laki-laki' | 'Perempuan';

export interface Student {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  gender: Gender;
  cityOrigin: string;
  provinceOrigin: string;
  rawProvince?: string;
  phone: string;
  degree: DegreeLevel;
  intakeYear: number;
  major: string;
  faculty: string;
  university: string;
  cityTurkey: string;
  disciplineCluster: string;
  originalCluster: string;
  researchFocus: string;
  keywords: string[];
  googleScholar: string | null;
  linkedin: string | null;
  academicWeb: string | null;
  readyToCollaborate: boolean;
  isCustomAdded?: boolean;
}

export interface FilterState {
  searchQuery: string;
  degree: 'ALL' | 'S2' | 'S3';
  disciplineCluster: string;
  cityTurkey: string;
  provinceOrigin: string;
  university: string;
  intakeYear: string;
  gender: 'ALL' | 'Laki-laki' | 'Perempuan';
  readyToCollaborate: 'ALL' | 'YES' | 'NO';
  selectedKeyword: string;
}
