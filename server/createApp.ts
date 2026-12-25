import express from 'express';
import type { Express, Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import type { Student } from '../src/types/student.ts';
import {
  parseGoogleFormCsvToStudents,
  parseMatrixToStudents,
  studentToSheetRow,
  extractSpreadsheetId,
  mergeStudentsList,
  getStudentMergeKey,
  isGoogleFormUrl,
  buildGoogleSheetExportCandidates,
  normalizeCluster,
  normalizeProvince,
  normalizeTurkeyCity,
  extractKeywords,
  cleanUrl,
} from '../src/utils/csvParser.ts';

dotenv.config();

function resolveRootDir(): string {
  const candidates = [
    process.cwd(),
    path.resolve(import.meta.dirname, '..'),
  ];
  for (const dir of candidates) {
    if (
      fsSync.existsSync(path.join(dir, 'src', 'data', 'students.json')) ||
      fsSync.existsSync(path.join(dir, 'data', 'scholars-db.json'))
    ) {
      return dir;
    }
  }
  return process.cwd();
}

const IS_SERVERLESS = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const ROOT_DIR = resolveRootDir();
const BUNDLED_STORE_PATH = path.join(ROOT_DIR, 'data', 'scholars-db.json');
const RUNTIME_DATA_DIR = IS_SERVERLESS
  ? path.join('/tmp', 'turkiya-scholar-hub')
  : path.join(ROOT_DIR, 'data');
const RUNTIME_STORE_PATH = path.join(RUNTIME_DATA_DIR, 'scholars-db.json');
const SEED_PATH = path.join(ROOT_DIR, 'src', 'data', 'students.json');

const GOOGLE_FORM_RESPONSE_URL =
  'https://docs.google.com/forms/d/1roTu3_6CUMETDS_FcKF4PFTZXWOwzzQ0kOBs2oNaR0E/formResponse';

const FORM_YEAR_OPTIONS = new Set(['2020', '2021', '2022', '2023', '2024', '2025']);
const FORM_CLUSTER_OPTIONS = new Set([
  'Ilmu Sosial dan Politik',
  'Ekonomi dan Bisnis',
  'Teknik dan Rekayasa',
  'Ilmu Komputer / AI / Data Science',
  'Kesehatan dan Kedokteran',
  'Pendidikan',
  'Hukum',
  'Pertanian dan Pangan',
  'Sains dan Matematika',
  'Ilmu Agama / Studi Islam',
  'Seni, Desain, dan Humaniora',
]);

export interface WorkspaceSheetConfig {
  spreadsheetId: string;
  spreadsheetName: string;
  sheetTitle: string;
  webViewLink?: string;
}

interface ScholarsStore {
  sheetUrl: string;
  workspaceSheet: WorkspaceSheetConfig | null;
  lastSyncedAt: string | null;
  lastSyncStatus: 'idle' | 'ok' | 'error';
  lastSyncMessage: string;
  lastSyncCount: number;
  students: Student[];
}

let store: ScholarsStore = {
  sheetUrl: (process.env.GOOGLE_SHEET_CSV_URL || '').trim(),
  workspaceSheet: null,
  lastSyncedAt: null,
  lastSyncStatus: 'idle',
  lastSyncMessage: '',
  lastSyncCount: 0,
  students: [],
};

let initStorePromise: Promise<void> | null = null;
let activeSyncPromise: Promise<{
  ok: boolean;
  addedCount: number;
  updatedCount: number;
  processedCount: number;
  error?: string;
}> | null = null;

async function readJsonFileIfExists<T>(filePath: string): Promise<T | null> {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function persistStore(): Promise<void> {
  try {
    await fs.mkdir(RUNTIME_DATA_DIR, { recursive: true });
    const tmpPath = `${RUNTIME_STORE_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    await fs.rename(tmpPath, RUNTIME_STORE_PATH);
  } catch (err) {
    console.warn('Unable to persist runtime store to disk:', err);
  }
}

export async function ensureStoreLoaded(): Promise<void> {
  if (initStorePromise) {
    return initStorePromise;
  }

  initStorePromise = (async () => {
    const seedStudents = (await readJsonFileIfExists<Student[]>(SEED_PATH)) || [];
    const envSheetUrl = (process.env.GOOGLE_SHEET_CSV_URL || '').trim();

    const runtimeParsed = await readJsonFileIfExists<Partial<ScholarsStore>>(RUNTIME_STORE_PATH);
    const bundledParsed =
      !runtimeParsed && BUNDLED_STORE_PATH !== RUNTIME_STORE_PATH
        ? await readJsonFileIfExists<Partial<ScholarsStore>>(BUNDLED_STORE_PATH)
        : null;
    const parsed = runtimeParsed || bundledParsed;

    if (parsed && Array.isArray(parsed.students) && parsed.students.length > 0) {
      const resolvedSheetUrl = envSheetUrl || parsed.sheetUrl || '';
      const mergedSeed =
        seedStudents.length > parsed.students.length && !resolvedSheetUrl
          ? mergeStudentsList(parsed.students, seedStudents, 'sheet-sync').students
          : parsed.students;

      store = {
        sheetUrl: resolvedSheetUrl,
        workspaceSheet: parsed.workspaceSheet || null,
        lastSyncedAt: parsed.lastSyncedAt || null,
        lastSyncStatus: parsed.lastSyncStatus || 'idle',
        lastSyncMessage: parsed.lastSyncMessage || '',
        lastSyncCount: mergedSeed.length,
        students: mergedSeed,
      };
      if (mergedSeed !== parsed.students || (!runtimeParsed && IS_SERVERLESS)) {
        await persistStore();
      }
      return;
    }

    store = {
      sheetUrl: envSheetUrl,
      workspaceSheet: null,
      lastSyncedAt: null,
      lastSyncStatus: 'idle',
      lastSyncMessage: '',
      lastSyncCount: seedStudents.length,
      students: seedStudents,
    };
    await persistStore();
  })();

  try {
    await initStorePromise;
  } catch (err) {
    initStorePromise = null;
    throw err;
  }
}

export function hasConfiguredSheetUrl(): boolean {
  return Boolean(store.sheetUrl);
}

export async function fetchSheetCsvAndSync(targetUrl?: string): Promise<{
  ok: boolean;
  addedCount: number;
  updatedCount: number;
  processedCount: number;
  error?: string;
}> {
  if (activeSyncPromise) {
    return activeSyncPromise;
  }

  activeSyncPromise = (async () => {
    await ensureStoreLoaded();
    const urlToUse = (targetUrl ?? store.sheetUrl).trim();
    if (!urlToUse) {
      return {
        ok: false,
        addedCount: 0,
        updatedCount: 0,
        processedCount: 0,
        error: 'Google Sheet URL is not configured yet.',
      };
    }

    if (isGoogleFormUrl(urlToUse)) {
      return {
        ok: false,
        addedCount: 0,
        updatedCount: 0,
        processedCount: 0,
        error: 'GOOGLE_FORM_URL_NOT_SHEET',
      };
    }

    if (!isAllowedGoogleSheetUrl(urlToUse)) {
      return {
        ok: false,
        addedCount: 0,
        updatedCount: 0,
        processedCount: 0,
        error: 'Only HTTPS Google Sheets URLs (docs.google.com) are allowed.',
      };
    }

    const candidates = buildGoogleSheetExportCandidates(urlToUse);
    let lastErr = 'Unable to fetch CSV from Google Sheet.';

    for (const candidateUrl of candidates) {
      try {
        const sep = candidateUrl.includes('?') ? '&' : '?';
        const bustedUrl = `${candidateUrl}${sep}_cb=${Date.now()}`;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 12000);
        const resp = await fetch(bustedUrl, {
          redirect: 'follow',
          signal: controller.signal,
          headers: {
            'User-Agent': 'TurkiyeScholarHub-Sync/1.0',
            Accept: 'text/csv,text/plain,*/*',
            'Cache-Control': 'no-cache, no-store',
            Pragma: 'no-cache',
          },
        });
        clearTimeout(timer);

        if (!resp.ok) {
          lastErr = `HTTP ${resp.status}`;
          continue;
        }

        const text = await resp.text();
        if (/<html|<!doctype html/i.test(text.slice(0, 600))) {
          lastErr =
            'Google Sheet requires public access. Set Share -> Anyone with the link (Viewer), or File -> Share -> Publish to web (CSV).';
          continue;
        }

        const parsedStudents = parseGoogleFormCsvToStudents(text);
        if (parsedStudents.length === 0) {
          lastErr = 'No valid scholar rows found in CSV.';
          continue;
        }

        const merged = mergeStudentsList(store.students, parsedStudents, 'sheet-sync');
        store.sheetUrl = urlToUse;
        store.students = merged.students;
        store.lastSyncedAt = new Date().toISOString();
        store.lastSyncStatus = 'ok';
        store.lastSyncMessage = `Synced ${parsedStudents.length} rows (${merged.addedCount} added, ${merged.updatedCount} updated)`;
        store.lastSyncCount = parsedStudents.length;
        await persistStore();

        return {
          ok: true,
          addedCount: merged.addedCount,
          updatedCount: merged.updatedCount,
          processedCount: parsedStudents.length,
        };
      } catch (err: unknown) {
        lastErr = err instanceof Error ? err.message : String(err);
      }
    }

    store.lastSyncStatus = 'error';
    store.lastSyncMessage = lastErr;
    await persistStore();

    return {
      ok: false,
      addedCount: 0,
      updatedCount: 0,
      processedCount: 0,
      error: lastErr,
    };
  })();

  try {
    return await activeSyncPromise;
  } finally {
    activeSyncPromise = null;
  }
}

async function submitToGoogleForm(student: Student): Promise<{ synced: boolean; message: string }> {
  try {
    const params = new URLSearchParams();
    params.set('entry.1884265043', student.name);
    params.set('entry.1909634497', student.email || 'belum.diisi@puspitur.org');
    params.set('entry.1212348438', student.gender === 'Perempuan' ? 'Perempuan' : 'Laki-laki');
    params.set('entry.513669972', student.cityOrigin || '-');
    params.set('entry.1997870921', student.provinceOrigin || '-');
    params.set('entry.1502056966', student.phone || '-');
    params.set('entry.1873567668', student.degree === 'S3' ? 'S3' : 'S2');

    const yearStr = String(student.intakeYear || 2025);
    if (FORM_YEAR_OPTIONS.has(yearStr)) {
      params.set('entry.1624346531', yearStr);
    } else {
      params.set('entry.1624346531', '__other_option__');
      params.set('entry.1624346531.other_option_response', yearStr);
    }

    params.set('entry.878456808', student.major);
    params.set('entry.1607365526', student.faculty || '-');
    params.set('entry.1490613402', student.university);
    params.set('entry.2112010053', student.cityTurkey);

    if (FORM_CLUSTER_OPTIONS.has(student.disciplineCluster)) {
      params.set('entry.2130132345', student.disciplineCluster);
    } else {
      params.set('entry.2130132345', '__other_option__');
      params.set('entry.2130132345.other_option_response', student.disciplineCluster);
    }

    params.set('entry.1608817131', student.researchFocus || student.major);
    if (student.googleScholar) params.set('entry.1249215776', student.googleScholar);
    if (student.linkedin) params.set('entry.584252143', student.linkedin);
    if (student.academicWeb) params.set('entry.903200113', student.academicWeb);
    params.set('entry.1335661601', student.readyToCollaborate ? 'Ya' : 'Tidak');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const resp = await fetch(GOOGLE_FORM_RESPONSE_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        'User-Agent': 'TurkiyeScholarHub-Sync/1.0',
      },
      body: params.toString(),
    });
    clearTimeout(timer);

    if (resp.ok) {
      return { synced: true, message: 'Submitted to Google Form successfully.' };
    }
    return { synced: false, message: `Google Form returned HTTP ${resp.status}` };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return { synced: false, message: msg };
  }
}

function formatCanonicalTimestamp(date: Date): string {
  return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;
}

function buildNormalizedStudent(body: Partial<Student>): Student {
  const now = new Date();
  const researchFocus = (body.researchFocus || '').trim();
  const keywords =
    Array.isArray(body.keywords) && body.keywords.length > 0
      ? body.keywords
      : extractKeywords(researchFocus);
  const rawTs = (body.timestamp || '').trim();
  const hasCanonicalTs = /^\d{2}\/\d{2}\/\d{4}\s+\d{1,2}:\d{2}(:\d{2})?$/.test(rawTs);

  return {
    id: body.id || `std-web-${Date.now()}`,
    timestamp: hasCanonicalTs ? rawTs : formatCanonicalTimestamp(now),
    name: (body.name || '').trim().replace(/\s+/g, ' '),
    email: (body.email || '').trim(),
    phone: (body.phone || '').trim(),
    gender: body.gender === 'Perempuan' ? 'Perempuan' : 'Laki-laki',
    degree: body.degree === 'S3' ? 'S3' : 'S2',
    intakeYear: Number(body.intakeYear) || now.getFullYear(),
    major: (body.major || '').trim(),
    faculty: (body.faculty || '').trim(),
    university: (body.university || '').trim(),
    cityTurkey: normalizeTurkeyCity(body.cityTurkey || 'Istanbul'),
    disciplineCluster: normalizeCluster(body.disciplineCluster || 'Teknik dan Rekayasa'),
    originalCluster: (body.disciplineCluster || 'Teknik dan Rekayasa').trim(),
    cityOrigin: (body.cityOrigin || '').trim(),
    provinceOrigin: normalizeProvince(body.provinceOrigin || 'Lainnya'),
    researchFocus,
    keywords: keywords.length > 0 ? keywords : [normalizeCluster(body.disciplineCluster || 'Lainnya')],
    googleScholar: cleanUrl(body.googleScholar ?? undefined),
    linkedin: cleanUrl(body.linkedin ?? undefined),
    academicWeb: cleanUrl(body.academicWeb ?? undefined),
    readyToCollaborate: Boolean(body.readyToCollaborate),
    isCustomAdded: true,
  };
}

function quoteSheetTitle(title: string): string {
  return `'${title.replace(/'/g, "''")}'`;
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  return token || null;
}

const ALLOWED_SHEET_HOSTS = new Set(['docs.google.com', 'spreadsheets.google.com']);

function isAllowedGoogleSheetUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'https:' && ALLOWED_SHEET_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function getConfiguredAdminEmails(): Set<string> | null {
  const raw = (process.env.ADMIN_EMAILS || '').trim();
  if (!raw) return null;
  const list = raw
    .split(',')
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
  return list.length > 0 ? new Set(list) : null;
}

function sanitizeStudentForPublic(student: Student): Student {
  return {
    ...student,
    phone: '',
  };
}

function sanitizeStudentsForResponse(students: Student[]): Student[] {
  return students.map(sanitizeStudentForPublic);
}

function sanitizePublicSyncMessage(message: string): string {
  if (!message) return '';
  return message.replace(/https?:\/\/\S+/gi, '[redacted-url]');
}

interface CachedTokenIdentity {
  email: string;
  verified: boolean;
  expiresAt: number;
}

const TOKEN_CACHE_TTL_MS = 60_000;
const verifiedTokenCache = new Map<string, CachedTokenIdentity>();

async function verifyGoogleAdminToken(
  req: Request
): Promise<{ ok: true; token: string; email: string } | { ok: false; status: number; error: string }> {
  const token = extractBearerToken(req);
  if (!token) {
    return { ok: false, status: 401, error: 'Missing Google OAuth Bearer token.' };
  }

  const cacheKey = crypto.createHash('sha256').update(token).digest('hex');
  const now = Date.now();
  let identity = verifiedTokenCache.get(cacheKey);

  if (!identity || identity.expiresAt <= now) {
    try {
      const resp = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(token)}`
      );
      if (!resp.ok) {
        verifiedTokenCache.delete(cacheKey);
        return { ok: false, status: 401, error: 'Invalid or expired Google OAuth token.' };
      }
      const info = (await resp.json().catch(() => ({}))) as {
        email?: string;
        email_verified?: string | boolean;
        expires_in?: string | number;
      };
      const email = (info.email || '').trim().toLowerCase();
      const verified = info.email_verified === true || info.email_verified === 'true';
      if (!email || !verified) {
        return { ok: false, status: 401, error: 'A verified Google account is required.' };
      }
      const ttlSeconds = Math.max(10, Math.min(60, Number(info.expires_in) || 60));
      identity = {
        email,
        verified,
        expiresAt: now + Math.min(TOKEN_CACHE_TTL_MS, ttlSeconds * 1000),
      };
      if (verifiedTokenCache.size > 200) {
        verifiedTokenCache.clear();
      }
      verifiedTokenCache.set(cacheKey, identity);
    } catch {
      return { ok: false, status: 401, error: 'Unable to verify Google OAuth token.' };
    }
  }

  const allowlist = getConfiguredAdminEmails();
  if (allowlist && !allowlist.has(identity.email)) {
    return {
      ok: false,
      status: 403,
      error: 'Your Google account is not authorized to perform admin actions.',
    };
  }

  return { ok: true, token, email: identity.email };
}

interface SheetTabMeta {
  sheetId: number;
  title: string;
  index: number;
  rowCount: number;
}

async function fetchSpreadsheetMetadata(
  spreadsheetId: string,
  token: string
): Promise<{ title: string; webViewLink?: string; tabs: SheetTabMeta[] }> {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=properties.title,spreadsheetUrl,sheets.properties`;
  const resp = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const msg = payload?.error?.message || `Google Sheets metadata HTTP ${resp.status}`;
    const err = new Error(msg) as Error & { status?: number };
    err.status = resp.status;
    throw err;
  }
  const sheetsList = (Array.isArray(payload?.sheets) ? payload.sheets : []) as Array<{
    properties?: {
      sheetId?: number;
      title?: string;
      index?: number;
      gridProperties?: { rowCount?: number };
    };
  }>;
  const tabs: SheetTabMeta[] = sheetsList.map((s) => ({
    sheetId: s.properties?.sheetId ?? 0,
    title: s.properties?.title || 'Sheet1',
    index: s.properties?.index ?? 0,
    rowCount: s.properties?.gridProperties?.rowCount ?? 0,
  }));
  return {
    title: (payload?.properties?.title as string) || 'Spreadsheet',
    webViewLink: (payload?.spreadsheetUrl as string) || undefined,
    tabs,
  };
}

export function createApp(): Express {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  app.use('/api', async (_req: Request, res: Response, next) => {
    try {
      await ensureStoreLoaded();
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      next();
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to initialize scholars store.',
      });
    }
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      totalStudents: store.students.length,
      hasSheetUrl: Boolean(store.sheetUrl),
      hasWorkspaceSheet: Boolean(store.workspaceSheet),
      lastSyncedAt: store.lastSyncedAt,
      lastSyncStatus: store.lastSyncStatus,
    });
  });

  app.get('/api/students', async (req: Request, res: Response) => {
    const shouldRefresh = req.query.refresh === '1';
    if (store.sheetUrl) {
      const ageMs = store.lastSyncedAt
        ? Date.now() - new Date(store.lastSyncedAt).getTime()
        : Number.MAX_SAFE_INTEGER;
      if (shouldRefresh || ageMs > 10_000) {
        await fetchSheetCsvAndSync();
      }
    }

    const authHeader = extractBearerToken(req);
    const adminAuth = authHeader ? await verifyGoogleAdminToken(req) : null;
    const isAdmin = Boolean(adminAuth?.ok);

    res.json({
      ok: true,
      students: sanitizeStudentsForResponse(store.students),
      total: store.students.length,
      isSheetConnected: Boolean(store.sheetUrl || store.workspaceSheet),
      sheetUrl: isAdmin ? store.sheetUrl : '',
      workspaceSheet: isAdmin ? store.workspaceSheet : null,
      lastSyncedAt: store.lastSyncedAt,
      lastSyncStatus: store.lastSyncStatus,
      lastSyncMessage: isAdmin
        ? store.lastSyncMessage
        : sanitizePublicSyncMessage(store.lastSyncMessage),
      lastSyncCount: store.lastSyncCount,
    });
  });

  app.post('/api/students', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }

    const body = req.body as Partial<Student> & { skipForm?: boolean };
    if (!body?.name?.trim() || !body?.major?.trim() || !body?.university?.trim()) {
      res.status(400).json({ ok: false, error: 'Name, major, and university are required.' });
      return;
    }

    const newStudent = buildNormalizedStudent(body);

    const incomingKey = getStudentMergeKey(newStudent);
    const existingMatch = store.students.find((s) => getStudentMergeKey(s) === incomingKey);
    const targetEntry: Student = existingMatch
      ? { ...newStudent, id: existingMatch.id }
      : newStudent;
    store.students = [
      ...store.students.filter((s) => getStudentMergeKey(s) !== incomingKey),
      targetEntry,
    ];
    store.lastSyncCount = store.students.length;
    await persistStore();

    const formResult = body.skipForm
      ? { synced: false, message: 'Skipped Form submission; synced directly via Google Sheets.' }
      : await submitToGoogleForm(targetEntry);

    if (formResult.synced && store.sheetUrl && !IS_SERVERLESS) {
      setTimeout(() => {
        fetchSheetCsvAndSync().catch(() => {});
      }, 3000);
    }

    res.status(201).json({
      ok: true,
      student: sanitizeStudentForPublic(targetEntry),
      students: sanitizeStudentsForResponse(store.students),
      total: store.students.length,
      googleFormSynced: formResult.synced,
      googleFormMessage: formResult.message,
    });
  });

  app.post('/api/sync', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }

    const { sheetUrl } = (req.body || {}) as { sheetUrl?: string };
    const result = await fetchSheetCsvAndSync(sheetUrl);

    if (!result.ok) {
      res.status(400).json({
        ok: false,
        error: result.error || 'Sync failed.',
        isSheetConnected: Boolean(store.sheetUrl || store.workspaceSheet),
        sheetUrl: store.sheetUrl,
        lastSyncedAt: store.lastSyncedAt,
      });
      return;
    }

    res.json({
      ok: true,
      students: sanitizeStudentsForResponse(store.students),
      total: store.students.length,
      processedCount: result.processedCount,
      addedCount: result.addedCount,
      updatedCount: result.updatedCount,
      isSheetConnected: Boolean(store.sheetUrl || store.workspaceSheet),
      sheetUrl: store.sheetUrl,
      lastSyncedAt: store.lastSyncedAt,
      lastSyncStatus: store.lastSyncStatus,
      lastSyncMessage: store.lastSyncMessage,
    });
  });

  app.post('/api/sync/csv', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }

    const { csvText } = (req.body || {}) as { csvText?: string };
    if (!csvText || typeof csvText !== 'string') {
      res.status(400).json({ ok: false, error: 'CSV content is required.' });
      return;
    }

    const parsedStudents = parseGoogleFormCsvToStudents(csvText);
    if (parsedStudents.length === 0) {
      res.status(400).json({ ok: false, error: 'No valid scholar rows found in CSV.' });
      return;
    }

    const merged = mergeStudentsList(store.students, parsedStudents, 'csv-upload');
    store.students = merged.students;
    store.lastSyncedAt = new Date().toISOString();
    store.lastSyncStatus = 'ok';
    store.lastSyncMessage = `Imported ${parsedStudents.length} rows from CSV (${merged.addedCount} added, ${merged.updatedCount} updated)`;
    store.lastSyncCount = parsedStudents.length;
    await persistStore();

    res.json({
      ok: true,
      students: sanitizeStudentsForResponse(store.students),
      total: store.students.length,
      processedCount: parsedStudents.length,
      addedCount: merged.addedCount,
      updatedCount: merged.updatedCount,
      isSheetConnected: Boolean(store.sheetUrl || store.workspaceSheet),
      sheetUrl: store.sheetUrl,
      workspaceSheet: store.workspaceSheet,
      lastSyncedAt: store.lastSyncedAt,
      lastSyncStatus: store.lastSyncStatus,
      lastSyncMessage: store.lastSyncMessage,
    });
  });

  // List user spreadsheets from Google Drive
  app.get('/api/workspace/sheets', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }
    const token = auth.token;

    try {
      const params = new URLSearchParams({
        q: "mimeType='application/vnd.google-apps.spreadsheet' and trashed=false",
        fields: 'files(id,name,modifiedTime,webViewLink)',
        orderBy: 'modifiedTime desc',
        pageSize: '50',
        supportsAllDrives: 'true',
        includeItemsFromAllDrives: 'true',
      });

      const resp = await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const payload = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const msg = payload?.error?.message || `Google Drive API HTTP ${resp.status}`;
        res.status(resp.status === 401 ? 401 : 400).json({
          ok: false,
          authError: resp.status === 401,
          error: msg,
        });
        return;
      }

      res.json({
        ok: true,
        files: Array.isArray(payload?.files) ? payload.files : [],
      });
    } catch (err: unknown) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  // Fetch spreadsheet tabs/metadata dynamically
  app.get('/api/workspace/sheets/:spreadsheetId/tabs', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }
    const token = auth.token;

    const spreadsheetId = req.params.spreadsheetId;
    try {
      const meta = await fetchSpreadsheetMetadata(spreadsheetId, token);
      res.json({
        ok: true,
        spreadsheetId,
        title: meta.title,
        webViewLink: meta.webViewLink,
        tabs: meta.tabs,
      });
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;
      res.status(status === 401 ? 401 : 400).json({
        ok: false,
        authError: status === 401,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  // Connect or sync a Google Sheet via Google Sheets API
  app.post('/api/workspace/sheets/sync', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }
    const token = auth.token;

    const body = (req.body || {}) as {
      spreadsheetId?: string;
      spreadsheetName?: string;
      sheetTitle?: string;
      urlOrId?: string;
    };

    const resolvedId =
      (body.spreadsheetId || '').trim() ||
      (body.urlOrId ? extractSpreadsheetId(body.urlOrId) || '' : '') ||
      store.workspaceSheet?.spreadsheetId ||
      '';

    if (!resolvedId) {
      res.status(400).json({ ok: false, error: 'Please select a Google Sheet or provide a valid Google Sheet link.' });
      return;
    }

    try {
      let spreadsheetName = (body.spreadsheetName || '').trim();
      let sheetTitle = (body.sheetTitle || '').trim();
      let webViewLink = store.workspaceSheet?.spreadsheetId === resolvedId ? store.workspaceSheet.webViewLink : undefined;

      if (!spreadsheetName || !sheetTitle) {
        const meta = await fetchSpreadsheetMetadata(resolvedId, token);
        if (!spreadsheetName) spreadsheetName = meta.title;
        if (!webViewLink) webViewLink = meta.webViewLink;
        if (!sheetTitle) {
          sheetTitle =
            (store.workspaceSheet?.spreadsheetId === resolvedId ? store.workspaceSheet.sheetTitle : '') ||
            meta.tabs[0]?.title ||
            'Form Responses 1';
        }
      }

      const range = quoteSheetTitle(sheetTitle);
      const valuesUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(resolvedId)}/values/${encodeURIComponent(range)}?majorDimension=ROWS`;
      const valuesResp = await fetch(valuesUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const valuesPayload = await valuesResp.json().catch(() => ({}));

      if (!valuesResp.ok) {
        const msg = valuesPayload?.error?.message || `Google Sheets values HTTP ${valuesResp.status}`;
        res.status(valuesResp.status === 401 ? 401 : 400).json({
          ok: false,
          authError: valuesResp.status === 401,
          error: msg,
        });
        return;
      }

      const matrix = Array.isArray(valuesPayload?.values) ? (valuesPayload.values as string[][]) : [];
      const parsedStudents = parseMatrixToStudents(matrix);
      if (parsedStudents.length === 0) {
        res.status(400).json({
          ok: false,
          error: `No valid scholar rows found in "${spreadsheetName}" (${sheetTitle}).`,
        });
        return;
      }

      const merged = mergeStudentsList(store.students, parsedStudents, 'workspace-sync');
      store.workspaceSheet = {
        spreadsheetId: resolvedId,
        spreadsheetName,
        sheetTitle,
        webViewLink,
      };
      store.students = merged.students;
      store.lastSyncedAt = new Date().toISOString();
      store.lastSyncStatus = 'ok';
      store.lastSyncMessage = `Synced ${parsedStudents.length} rows from "${spreadsheetName}" (${sheetTitle})`;
      store.lastSyncCount = parsedStudents.length;
      await persistStore();

      res.json({
        ok: true,
        students: sanitizeStudentsForResponse(store.students),
        total: store.students.length,
        processedCount: parsedStudents.length,
        addedCount: merged.addedCount,
        updatedCount: merged.updatedCount,
        isSheetConnected: Boolean(store.sheetUrl || store.workspaceSheet),
        workspaceSheet: store.workspaceSheet,
        sheetUrl: store.sheetUrl,
        lastSyncedAt: store.lastSyncedAt,
        lastSyncStatus: store.lastSyncStatus,
        lastSyncMessage: store.lastSyncMessage,
      });
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;
      res.status(status === 401 ? 401 : 400).json({
        ok: false,
        authError: status === 401,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  // Disconnect Workspace Google Sheet
  app.post('/api/workspace/sheets/disconnect', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }

    store.workspaceSheet = null;
    await persistStore();
    res.json({ ok: true, workspaceSheet: null, isSheetConnected: Boolean(store.sheetUrl) });
  });

  // Append a confirmed scholar row directly to the exact last row of the connected Google Sheet
  app.post('/api/workspace/sheets/append', async (req: Request, res: Response) => {
    const auth = await verifyGoogleAdminToken(req);
    if (!auth.ok) {
      res.status(auth.status).json({ ok: false, authError: auth.status === 401, error: auth.error });
      return;
    }
    const token = auth.token;

    const body = (req.body || {}) as {
      student?: Partial<Student>;
      spreadsheetId?: string;
      sheetTitle?: string;
    };

    const rawStudent = body.student;
    const spreadsheetId = (body.spreadsheetId || store.workspaceSheet?.spreadsheetId || '').trim();
    let sheetTitle = (body.sheetTitle || store.workspaceSheet?.sheetTitle || '').trim();

    if (!rawStudent?.name?.trim() || !rawStudent?.major?.trim() || !rawStudent?.university?.trim() || !spreadsheetId) {
      res.status(400).json({
        ok: false,
        error: 'Valid student record (name, major, university) and connected Google Sheet configuration are required.',
      });
      return;
    }

    const student = buildNormalizedStudent(rawStudent);

    try {
      const meta = await fetchSpreadsheetMetadata(spreadsheetId, token);
      let targetTab = sheetTitle
        ? meta.tabs.find((tab) => tab.title === sheetTitle)
        : undefined;
      if (!targetTab) {
        targetTab =
          meta.tabs.find((tab) => /form\s*responses|jawaban/i.test(tab.title)) ||
          meta.tabs[0];
        sheetTitle = targetTab?.title || 'Sheet1';
      }
      const quotedTitle = quoteSheetTitle(sheetTitle);

      const valuesUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(quotedTitle)}?majorDimension=ROWS`;
      const valuesResp = await fetch(valuesUrl, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const valuesPayload = await valuesResp.json().catch(() => ({}));
      if (!valuesResp.ok) {
        const msg = valuesPayload?.error?.message || `Google Sheets read HTTP ${valuesResp.status}`;
        res.status(valuesResp.status === 401 ? 401 : 400).json({
          ok: false,
          authError: valuesResp.status === 401,
          error: msg,
        });
        return;
      }

      const existingRows = Array.isArray(valuesPayload?.values)
        ? (valuesPayload.values as string[][])
        : [];
      const headers = Array.isArray(existingRows[0]) ? existingRows[0] : [];

      let lastNonEmptyRow = existingRows.length > 0 ? 1 : 0;
      for (let i = existingRows.length - 1; i >= 0; i--) {
        const rowCells = existingRows[i];
        if (Array.isArray(rowCells) && rowCells.some((cell) => String(cell ?? '').trim() !== '')) {
          lastNonEmptyRow = i + 1;
          break;
        }
      }

      const nextRowNumber = Math.max(2, lastNonEmptyRow + 1);
      const rowValues = studentToSheetRow(student, headers);

      if (targetTab && targetTab.rowCount > 0 && nextRowNumber > targetTab.rowCount) {
        const rowsToAdd = Math.max(20, nextRowNumber - targetTab.rowCount + 10);
        const expandResp = await fetch(
          `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}:batchUpdate`,
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              requests: [
                {
                  appendDimension: {
                    sheetId: targetTab.sheetId,
                    dimension: 'ROWS',
                    length: rowsToAdd,
                  },
                },
              ],
            }),
          }
        );
        if (!expandResp.ok) {
          const expandPayload = await expandResp.json().catch(() => ({}));
          const msg = expandPayload?.error?.message || `Google Sheets expand grid HTTP ${expandResp.status}`;
          res.status(expandResp.status === 401 ? 401 : 400).json({
            ok: false,
            authError: expandResp.status === 401,
            error: msg,
          });
          return;
        }
      }

      const targetRange = `${quotedTitle}!A${nextRowNumber}`;
      const updateUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(targetRange)}?valueInputOption=USER_ENTERED`;
      const updateResp = await fetch(updateUrl, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          range: targetRange,
          majorDimension: 'ROWS',
          values: [rowValues],
        }),
      });
      const updatePayload = await updateResp.json().catch(() => ({}));
      if (!updateResp.ok) {
        const msg = updatePayload?.error?.message || `Google Sheets write HTTP ${updateResp.status}`;
        res.status(updateResp.status === 401 ? 401 : 400).json({
          ok: false,
          authError: updateResp.status === 401,
          error: msg,
        });
        return;
      }

      const confirmedStudent: Student = { ...student, isCustomAdded: true };
      const key = getStudentMergeKey(confirmedStudent);
      const existingMatch = store.students.find((s) => getStudentMergeKey(s) === key);
      const finalStudent = existingMatch ? { ...confirmedStudent, id: existingMatch.id } : confirmedStudent;
      store.students = [
        ...store.students.filter((s) => getStudentMergeKey(s) !== key),
        finalStudent,
      ];

      store.workspaceSheet = {
        spreadsheetId,
        spreadsheetName: meta.title || store.workspaceSheet?.spreadsheetName || spreadsheetId,
        sheetTitle,
        webViewLink: meta.webViewLink || store.workspaceSheet?.webViewLink,
      };
      store.lastSyncedAt = new Date().toISOString();
      store.lastSyncStatus = 'ok';
      store.lastSyncCount = store.students.length;
      store.lastSyncMessage = `Added "${student.name}" to row #${nextRowNumber} of "${store.workspaceSheet.spreadsheetName}" (${sheetTitle})`;
      await persistStore();

      res.json({
        ok: true,
        appended: true,
        appendedRowNumber: nextRowNumber,
        updatedRange: updatePayload?.updatedRange || targetRange,
        students: sanitizeStudentsForResponse(store.students),
        total: store.students.length,
        isSheetConnected: Boolean(store.sheetUrl || store.workspaceSheet),
        workspaceSheet: store.workspaceSheet,
        spreadsheetName: store.workspaceSheet.spreadsheetName,
        sheetTitle,
        lastSyncedAt: store.lastSyncedAt,
        lastSyncStatus: store.lastSyncStatus,
        lastSyncMessage: store.lastSyncMessage,
      });
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status;
      res.status(status === 401 ? 401 : 500).json({
        ok: false,
        authError: status === 401,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  return app;
}
