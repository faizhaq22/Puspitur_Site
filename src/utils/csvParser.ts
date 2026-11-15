import type { Student } from '../types/student.ts';
import { resolveCanonicalTurkeyCity } from '../constants/turkeyCities.ts';

export function parseCSVText(text: string): string[][] {
  const cleanedText = text.replace(/^\uFEFF/, '');
  const lines: string[][] = [];
  let row: string[] = [''];
  let inQuotes = false;

  for (let i = 0; i < cleanedText.length; i++) {
    const c = cleanedText[i];
    const next = cleanedText[i + 1];

    if (c === '"') {
      if (inQuotes && next === '"') {
        row[row.length - 1] += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      row.push('');
    } else if ((c === '\r' || c === '\n') && !inQuotes) {
      if (c === '\r' && next === '\n') i++;
      if (row.length > 1 || row[0] !== '') {
        lines.push(row);
      }
      row = [''];
    } else {
      row[row.length - 1] += c;
    }
  }

  if (row.length > 1 || row[0] !== '') lines.push(row);
  return lines;
}

export function normalizeProvince(prov: string): string {
  if (!prov) return 'Lainnya';
  const p = prov.trim();
  if (/^JATENG$/i.test(p) || /jawa tengah/i.test(p)) return 'Jawa Tengah';
  if (/jawa timur|jawatimur/i.test(p)) return 'Jawa Timur';
  if (/jawa barat/i.test(p)) return 'Jawa Barat';
  if (/jakarta/i.test(p)) return 'DKI Jakarta';
  if (/yogyakarta|diy/i.test(p)) return 'DI Yogyakarta';
  if (/sumbar|sumatera barat/i.test(p)) return 'Sumatera Barat';
  if (/sumsel|sumatera selatan/i.test(p)) return 'Sumatera Selatan';
  if (/sumatera utara/i.test(p)) return 'Sumatera Utara';
  if (/sulawesi selatan/i.test(p)) return 'Sulawesi Selatan';
  if (/sulawesi tengah/i.test(p)) return 'Sulawesi Tengah';
  if (/kalimantan barat/i.test(p)) return 'Kalimantan Barat';
  if (/kepulauan riau/i.test(p)) return 'Kepulauan Riau';
  if (/riau/i.test(p)) return 'Riau';
  if (/aceh/i.test(p)) return 'Aceh';
  if (/banten/i.test(p)) return 'Banten';
  if (/lampung/i.test(p)) return 'Lampung';
  if (/nusa tenggara timur|ntt/i.test(p)) return 'Nusa Tenggara Timur';
  if (/maluku/i.test(p)) return 'Maluku';
  if (/papua/i.test(p)) return 'Papua Barat Daya';
  return p;
}

export function normalizeTurkeyCity(city: string): string {
  return resolveCanonicalTurkeyCity(city);
}

export function normalizeCluster(cl: string): string {
  if (!cl) return 'Lainnya';
  const c = cl.trim();
  if (/komputer|ai|data science/i.test(c)) return 'Ilmu Komputer / AI / Data Science';
  if (/teknik geologi|teknik dan rekayasa|nanotechnology/i.test(c)) return 'Teknik dan Rekayasa';
  if (/ekonomi dan bisnis/i.test(c)) return 'Ekonomi dan Bisnis';
  if (/sosial dan politik/i.test(c)) return 'Ilmu Sosial dan Politik';
  if (/pendidikan/i.test(c)) return 'Pendidikan';
  if (/^hukum$|ilmu hukum|\blaw\b/i.test(c)) return 'Hukum';
  if (/agama|studi islam/i.test(c)) return 'Ilmu Agama / Studi Islam';
  if (/pertanian|pangan|perikanan/i.test(c)) return 'Pertanian dan Pangan';
  if (/seni|desain|humaniora|literatur/i.test(c)) return 'Seni, Desain, dan Humaniora';
  if (/kesehatan|kedokteran/i.test(c)) return 'Kesehatan dan Kedokteran';
  if (/sains dan matematika|sains dan teknik|natural science/i.test(c)) return 'Sains dan Matematika';
  return c;
}

export function extractKeywords(str: string): string[] {
  if (!str) return [];
  const items = str
    .split(/[,;\n•/]/)
    .map((s) => s.trim().replace(/^[-•*\s]+|[-•*\s]+$/g, ''))
    .filter((s) => s.length > 2 && !/^(dll|etc|and)$/i.test(s));
  return Array.from(new Set(items));
}

export function cleanUrl(url: string | undefined): string | null {
  if (!url) return null;
  const u = url.trim();
  if (
    !u ||
    u === '-' ||
    u === '0' ||
    /^(tidak|tidak ada|belum|belum ada|none|null|n\/a|na|-+)$/i.test(u)
  ) {
    return null;
  }
  if (/^https?:\/\//i.test(u)) return u;
  if (/^www\./i.test(u)) return 'https://' + u;
  if (/linkedin\.com/i.test(u)) return 'https://' + u.replace(/^https?:\/\//, '');
  if (/orcid\.org/i.test(u)) {
    const match = u.match(/(?:https?:\/\/orcid\.org\/)?([0-9]{4}-[0-9]{4}-[0-9]{4}-[0-9]{3}[0-9X])/i);
    if (match) return 'https://orcid.org/' + match[1];
    return 'https://' + u.replace(/^https?:\/\//, '');
  }
  if (/^\d{4}-\d{4}-\d{4}-\d{3}[0-9X]$/i.test(u)) {
    return 'https://orcid.org/' + u.toUpperCase();
  }
  if (/scholar\.google/i.test(u)) return 'https://' + u.replace(/^https?:\/\//, '');
  if (/researchgate\.net/i.test(u)) {
    const match = u.match(/https?:\/\/[^\s]+/i);
    if (match) return match[0];
    return 'https://' + u.replace(/^https?:\/\//, '');
  }
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(u)) {
    return 'https://' + u;
  }
  return null;
}

function stableHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function resolveColumnMap(headers: string[]) {
  const norm = headers.map((h) => h.toLowerCase().replace(/\s+/g, ' ').trim());
  const findIdx = (patterns: RegExp[], fallback: number): number => {
    for (const pat of patterns) {
      const idx = norm.findIndex((h) => pat.test(h));
      if (idx !== -1) return idx;
    }
    return fallback;
  };

  return {
    timestamp: findIdx([/timestamp|cap waktu|waktu/], 0),
    name: findIdx([/nama lengkap|full name|nama/], 1),
    email: findIdx([/email/], 2),
    gender: findIdx([/jenis kelamin|gender/], 3),
    cityOrigin: findIdx([/asal kota|kabupaten/], 4),
    provinceOrigin: findIdx([/provinsi asal|provinsi/], 5),
    phone: findIdx([/telepon|whatsapp|nomer|nomor/], 6),
    degree: findIdx([/jenjang studi|jenjang|degree/], 7),
    intakeYear: findIdx([/tahun masuk|intake|year/], 8),
    major: findIdx([/program studi|prodi|major/], 9),
    faculty: findIdx([/fakultas|departemen|faculty/], 10),
    university: findIdx([/nama universitas|universitas di turki|university/], 11),
    cityTurkey: findIdx([/kota universitas|kota di turki/], 12),
    cluster: findIdx([/rumpun bidang|rumpun ilmu|cluster/], 13),
    research: findIdx([/fokus.*riset|minat riset|research/], 14),
    scholar: findIdx([/google scholar|scholar/], 15),
    linkedin: findIdx([/linkedin/], 16),
    academicWeb: findIdx([/orcid|researchgate|website akademik/], 17),
    collab: findIdx([/kolaborasi|bersedia dihubungi/], 18),
  };
}

export function parseMatrixToStudents(lines: string[][]): Student[] {
  if (!lines || lines.length < 2) return [];

  const col = resolveColumnMap(lines[0]);
  const results: Student[] = [];

  lines.slice(1).forEach((r, idx) => {
    const rawName = (r[col.name] || '').trim().replace(/\s+/g, ' ');
    const rawEmail = (r[col.email] || '').trim();
    const rawUniv = (r[col.university] || '').trim();

    if (!rawName && !rawEmail && !rawUniv) {
      return;
    }

    const rawTimestamp = (r[col.timestamp] || '').trim();
    const rawProv = r[col.provinceOrigin] || '';
    const rawCityTr = r[col.cityTurkey] || '';
    const rawCluster = r[col.cluster] || '';
    const rawResearch = r[col.research] || '';
    const rawYear = parseInt((r[col.intakeYear] || '').trim(), 10) || 2024;
    const rawCollab = (r[col.collab] || '').trim();

    const keySeed = rawEmail || `${rawName}-${rawTimestamp}-${idx + 1}`;
    results.push({
      id: `form-${idx + 1}-${stableHash(keySeed)}`,
      timestamp: rawTimestamp,
      name: rawName || 'Mahasiswa',
      email: rawEmail,
      gender: (r[col.gender] || '').trim().toLowerCase().includes('perempuan')
        ? 'Perempuan'
        : 'Laki-laki',
      cityOrigin: (r[col.cityOrigin] || '').trim(),
      provinceOrigin: normalizeProvince(rawProv),
      rawProvince: rawProv.trim(),
      phone: (r[col.phone] || '').trim(),
      degree: (r[col.degree] || '').trim().toUpperCase().includes('S3') ? 'S3' : 'S2',
      intakeYear: rawYear,
      major: (r[col.major] || '').trim(),
      faculty: (r[col.faculty] || '').trim(),
      university: rawUniv,
      cityTurkey: normalizeTurkeyCity(rawCityTr),
      disciplineCluster: normalizeCluster(rawCluster),
      originalCluster: rawCluster.trim(),
      researchFocus: rawResearch.trim(),
      keywords: extractKeywords(rawResearch),
      googleScholar: cleanUrl(r[col.scholar]),
      linkedin: cleanUrl(r[col.linkedin]),
      academicWeb: cleanUrl(r[col.academicWeb]),
      readyToCollaborate: /^ya|yes|evet/i.test(rawCollab),
    });
  });

  return results;
}

export function parseGoogleFormCsvToStudents(csvText: string): Student[] {
  return parseMatrixToStudents(parseCSVText(csvText));
}

function resolveHeaderIndicesForWrite(headers: string[]) {
  const norm = headers.map((h) => h.toLowerCase().replace(/\s+/g, ' ').trim());
  const used = new Set<number>();
  const findIdx = (patterns: RegExp[]): number => {
    for (const pat of patterns) {
      const idx = norm.findIndex((h, i) => !used.has(i) && pat.test(h));
      if (idx !== -1) {
        used.add(idx);
        return idx;
      }
    }
    return -1;
  };

  return {
    timestamp: findIdx([/timestamp|cap waktu|waktu/]),
    name: findIdx([/nama lengkap|full name|^nama\b/]),
    email: findIdx([/email/]),
    gender: findIdx([/jenis kelamin|gender/]),
    cityOrigin: findIdx([/asal kota|kabupaten/]),
    provinceOrigin: findIdx([/provinsi asal|provinsi/]),
    phone: findIdx([/telepon|whatsapp|nomer|nomor/]),
    degree: findIdx([/jenjang studi|jenjang|degree/]),
    intakeYear: findIdx([/tahun masuk|intake|year/]),
    major: findIdx([/program studi|prodi|major/]),
    faculty: findIdx([/fakultas|departemen|faculty/]),
    university: findIdx([/nama universitas|universitas di turki|university/]),
    cityTurkey: findIdx([/kota universitas|kota di turki|city/]),
    cluster: findIdx([/rumpun bidang|rumpun ilmu|cluster/]),
    research: findIdx([/fokus.*riset|minat riset|research/]),
    scholar: findIdx([/google scholar|scholar/]),
    linkedin: findIdx([/linkedin/]),
    academicWeb: findIdx([/orcid|researchgate|website akademik/]),
    collab: findIdx([/kolaborasi|bersedia dihubungi/]),
  };
}

export function studentToSheetRow(student: Student, headers?: string[]): string[] {
  const defaultLength = 19;
  const col =
    headers && headers.length > 0
      ? resolveHeaderIndicesForWrite(headers)
      : {
          timestamp: 0,
          name: 1,
          email: 2,
          gender: 3,
          cityOrigin: 4,
          provinceOrigin: 5,
          phone: 6,
          degree: 7,
          intakeYear: 8,
          major: 9,
          faculty: 10,
          university: 11,
          cityTurkey: 12,
          cluster: 13,
          research: 14,
          scholar: 15,
          linkedin: 16,
          academicWeb: 17,
          collab: 18,
        };

  const validIndices = Object.values(col).filter((v) => v >= 0);
  const maxIdx = Math.max(
    headers && headers.length > 0 ? headers.length - 1 : defaultLength - 1,
    ...(validIndices.length > 0 ? validIndices : [0])
  );
  const row = new Array<string>(maxIdx + 1).fill('');

  const setCol = (idx: number, value: string) => {
    if (idx >= 0) row[idx] = value;
  };

  setCol(col.timestamp, student.timestamp || new Date().toLocaleString('id-ID'));
  setCol(col.name, student.name || '');
  setCol(col.email, student.email || '');
  setCol(col.gender, student.gender || 'Laki-laki');
  setCol(col.cityOrigin, student.cityOrigin || '');
  setCol(col.provinceOrigin, student.provinceOrigin || '');
  setCol(col.phone, student.phone || '');
  setCol(col.degree, student.degree || 'S2');
  setCol(col.intakeYear, String(student.intakeYear || new Date().getFullYear()));
  setCol(col.major, student.major || '');
  setCol(col.faculty, student.faculty || '');
  setCol(col.university, student.university || '');
  setCol(col.cityTurkey, student.cityTurkey || '');
  setCol(col.cluster, student.disciplineCluster || '');
  setCol(col.research, student.researchFocus || '');
  setCol(col.scholar, student.googleScholar || '');
  setCol(col.linkedin, student.linkedin || '');
  setCol(col.academicWeb, student.academicWeb || '');
  setCol(col.collab, student.readyToCollaborate ? 'Ya' : 'Tidak');

  return row;
}

export function getStudentMergeKey(student: Student): string {
  const email = (student.email || '').trim().toLowerCase();
  const cleanName = (student.name || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
  if (email && email.includes('@')) {
    return `email:${email}|name:${cleanName}`;
  }
  return `name:${cleanName}|univ:${(student.university || '').trim().toLowerCase()}`;
}

const CUSTOM_SYNC_GRACE_MS = 6 * 60 * 1000;

function isWithinCustomSyncGrace(student: Student, nowMs: number): boolean {
  const idMatch = /^std-web-(\d+)$/.exec(student.id || '');
  if (!idMatch) return false;
  const createdMs = Number(idMatch[1]);
  if (!Number.isFinite(createdMs)) return false;
  const ageMs = nowMs - createdMs;
  return ageMs >= -60_000 && ageMs <= CUSTOM_SYNC_GRACE_MS;
}

export function mergeStudentsList(
  existing: Student[],
  incoming: Student[],
  mode: 'sheet-sync' | 'workspace-sync' | 'csv-upload' = 'sheet-sync'
): { students: Student[]; addedCount: number; updatedCount: number } {
  const existingByKey = new Map<string, Student>();
  existing.forEach((s) => {
    existingByKey.set(getStudentMergeKey(s), s);
  });

  let addedCount = 0;
  let updatedCount = 0;

  if (mode === 'sheet-sync' || mode === 'workspace-sync') {
    const incomingMap = new Map<string, Student>();
    incoming.forEach((s) => {
      const key = getStudentMergeKey(s);
      const prev = existingByKey.get(key);
      if (prev) {
        updatedCount++;
        incomingMap.set(key, { ...s, id: prev.id });
      } else {
        addedCount++;
        incomingMap.set(key, s);
      }
    });

    // Only preserve very recent website-added custom entries during cached CSV polling
    // (Google Workspace API sync is real-time and authoritative, so deleted rows are removed immediately)
    const customPending: Student[] = [];
    if (mode === 'sheet-sync') {
      const nowMs = Date.now();
      existing.forEach((s) => {
        const key = getStudentMergeKey(s);
        if (s.isCustomAdded && !incomingMap.has(key) && isWithinCustomSyncGrace(s, nowMs)) {
          customPending.push(s);
        }
      });
    }

    return {
      students: [...Array.from(incomingMap.values()), ...customPending],
      addedCount,
      updatedCount,
    };
  }

  // csv-upload: merge into existing dataset
  const merged = new Map<string, Student>(existingByKey);
  incoming.forEach((s) => {
    const key = getStudentMergeKey(s);
    const prev = merged.get(key);
    if (prev) {
      updatedCount++;
      merged.set(key, { ...s, id: prev.id });
    } else {
      addedCount++;
      merged.set(key, s);
    }
  });

  return {
    students: Array.from(merged.values()),
    addedCount,
    updatedCount,
  };
}

export function isGoogleFormUrl(url: string): boolean {
  return /docs\.google\.com\/forms\//i.test(url);
}

export function buildGoogleSheetExportCandidates(rawUrl: string): string[] {
  const trimmed = rawUrl.trim();
  if (!trimmed) return [];

  const gidMatch = trimmed.match(/[#&?]gid=([0-9]+)/i);
  const gid = gidMatch ? gidMatch[1] : null;

  // Published to web link: /spreadsheets/d/e/2PACX-.../pubhtml or /pub
  const pubMatch = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/e\/([a-zA-Z0-9-_]+)/i);
  if (pubMatch) {
    const pubId = pubMatch[1];
    const base = `https://docs.google.com/spreadsheets/d/e/${pubId}/pub?output=csv${gid ? `&single=true&gid=${gid}` : ''}`;
    const candidates = [base];
    if (/output=csv/i.test(trimmed) && !candidates.includes(trimmed)) {
      candidates.unshift(trimmed);
    }
    return candidates;
  }

  // Standard spreadsheet URL: /spreadsheets/d/{ID}/edit...
  const sheetMatch = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/i);
  if (sheetMatch) {
    const sheetId = sheetMatch[1];
    const exportCsv = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv${gid ? `&gid=${gid}` : ''}`;
    const gvizCsv = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv${gid ? `&gid=${gid}` : ''}`;
    const pubCsv = `https://docs.google.com/spreadsheets/d/${sheetId}/pub?output=csv${gid ? `&gid=${gid}` : ''}`;
    const candidates = [exportCsv, gvizCsv, pubCsv];
    if ((/format=csv|output=csv|tqx=out:csv/i.test(trimmed)) && !candidates.includes(trimmed)) {
      candidates.unshift(trimmed);
    }
    return candidates;
  }

  return [trimmed];
}

export function extractSpreadsheetId(rawUrlOrId: string): string | null {
  const trimmed = rawUrlOrId.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/i);
  if (match && match[1] !== 'e') return match[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

