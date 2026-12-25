import React, { useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import { Student } from '../types/student';
import {
  X,
  RefreshCw,
  ExternalLink,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  HelpCircle,
  Radio,
  LogOut,
  Search,
  Unlink,
  Link2,
} from 'lucide-react';
import { Translations } from '../i18n/translations';
import { SyncMeta } from './Navbar';
import { GoogleSignInButton } from './GoogleSignInButton';

interface DriveSpreadsheetFile {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

interface SheetTabInfo {
  sheetId: number;
  title: string;
  index: number;
  rowCount: number;
}

interface GoogleFormSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSyncStudents: (updatedStudents: Student[], meta?: Partial<SyncMeta>) => void;
  currentStudents: Student[];
  syncMeta: SyncMeta;
  t: Translations;
  googleUser: User | null;
  accessToken: string | null;
  onGoogleSignIn: () => Promise<string | null>;
  onGoogleLogout: () => Promise<void>;
  onAuthExpired: () => void;
}

const FORM_VIEW_URL =
  'https://docs.google.com/forms/d/1roTu3_6CUMETDS_FcKF4PFTZXWOwzzQ0kOBs2oNaR0E/viewform';
const FORM_EDIT_RESPONSES_URL =
  'https://docs.google.com/forms/d/1roTu3_6CUMETDS_FcKF4PFTZXWOwzzQ0kOBs2oNaR0E/edit#responses';

export const GoogleFormSyncModal: React.FC<GoogleFormSyncModalProps> = ({
  isOpen,
  onClose,
  onSyncStudents,
  syncMeta,
  t,
  googleUser,
  accessToken,
  onGoogleSignIn,
  onGoogleLogout,
  onAuthExpired,
}) => {
  const [activeTab, setActiveTab] = useState<'live' | 'upload' | 'form'>('live');
  const [sheetUrl, setSheetUrl] = useState<string>(syncMeta.sheetUrl || '');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Google Drive & Sheets API states
  const [driveFiles, setDriveFiles] = useState<DriveSpreadsheetFile[]>([]);
  const [hasFetchedDrive, setHasFetchedDrive] = useState<boolean>(false);
  const [isLoadingFiles, setIsLoadingFiles] = useState<boolean>(false);
  const [sheetSearch, setSheetSearch] = useState<string>('');
  const [selectedSpreadsheetId, setSelectedSpreadsheetId] = useState<string>(
    syncMeta.workspaceSheet?.spreadsheetId || ''
  );
  const [selectedSpreadsheetName, setSelectedSpreadsheetName] = useState<string>(
    syncMeta.workspaceSheet?.spreadsheetName || ''
  );
  const [tabs, setTabs] = useState<SheetTabInfo[]>([]);
  const [selectedSheetTitle, setSelectedSheetTitle] = useState<string>(
    syncMeta.workspaceSheet?.sheetTitle || ''
  );
  const [isLoadingTabs, setIsLoadingTabs] = useState<boolean>(false);

  useEffect(() => {
    setHasFetchedDrive(false);
    if (!accessToken) {
      setDriveFiles([]);
      setTabs([]);
    }
  }, [accessToken]);

  useEffect(() => {
    if (isOpen) {
      setSheetUrl(syncMeta.sheetUrl || '');
      setStatusMessage(null);
    }
  }, [isOpen, syncMeta.sheetUrl]);

  useEffect(() => {
    if (syncMeta.workspaceSheet) {
      setSelectedSpreadsheetId((prev) => prev || syncMeta.workspaceSheet!.spreadsheetId);
      setSelectedSpreadsheetName((prev) => prev || syncMeta.workspaceSheet!.spreadsheetName);
      setSelectedSheetTitle((prev) => prev || syncMeta.workspaceSheet!.sheetTitle);
    }
  }, [syncMeta.workspaceSheet]);

  const loadDriveSpreadsheets = useCallback(
    async (tokenToUse: string) => {
      setIsLoadingFiles(true);
      try {
        const resp = await fetch('/api/workspace/sheets', {
          headers: { Authorization: `Bearer ${tokenToUse}` },
        });
        const data = await resp.json();
        if (resp.status === 401 || data?.authError) {
          onAuthExpired();
          setStatusMessage({ type: 'error', text: t.wsTokenExpired });
          return;
        }
        if (!resp.ok || !data?.ok) {
          throw new Error(data?.error || `HTTP ${resp.status}`);
        }
        const files: DriveSpreadsheetFile[] = Array.isArray(data.files) ? data.files : [];
        setDriveFiles(files);
        setHasFetchedDrive(true);

        // Preselect existing linked sheet or the most recent spreadsheet if none selected
        if (files.length > 0) {
          const linked = syncMeta.workspaceSheet?.spreadsheetId
            ? files.find((f) => f.id === syncMeta.workspaceSheet?.spreadsheetId)
            : null;
          const initial = linked || files[0];
          setSelectedSpreadsheetId((prev) => prev || initial.id);
          setSelectedSpreadsheetName((prev) => prev || initial.name);
        }
      } catch (err: unknown) {
        setHasFetchedDrive(true);
        setStatusMessage({
          type: 'error',
          text: err instanceof Error ? err.message : String(err),
        });
      } finally {
        setIsLoadingFiles(false);
      }
    },
    [onAuthExpired, syncMeta.workspaceSheet?.spreadsheetId, t.wsTokenExpired]
  );

  const loadSpreadsheetTabs = useCallback(
    async (spreadsheetId: string, tokenToUse: string) => {
      if (!spreadsheetId || !tokenToUse) return;
      setIsLoadingTabs(true);
      setTabs([]);
      setSelectedSheetTitle('');
      try {
        const resp = await fetch(
          `/api/workspace/sheets/${encodeURIComponent(spreadsheetId)}/tabs`,
          {
            headers: { Authorization: `Bearer ${tokenToUse}` },
          }
        );
        const data = await resp.json();
        if (resp.status === 401 || data?.authError) {
          onAuthExpired();
          setStatusMessage({ type: 'error', text: t.wsTokenExpired });
          return;
        }
        if (!resp.ok || !data?.ok) {
          throw new Error(data?.error || `HTTP ${resp.status}`);
        }
        const loadedTabs: SheetTabInfo[] = Array.isArray(data.tabs) ? data.tabs : [];
        setTabs(loadedTabs);
        if (data.title) {
          setSelectedSpreadsheetName(data.title);
        }
        if (loadedTabs.length > 0) {
          const matchingExisting = loadedTabs.find(
            (tab) => tab.title === syncMeta.workspaceSheet?.sheetTitle
          );
          const responseFormTab = loadedTabs.find((tab) =>
            /form\s*responses|jawaban/i.test(tab.title)
          );
          setSelectedSheetTitle(
            matchingExisting?.title || responseFormTab?.title || loadedTabs[0].title
          );
        }
      } catch (err: unknown) {
        setStatusMessage({
          type: 'error',
          text: err instanceof Error ? err.message : String(err),
        });
      } finally {
        setIsLoadingTabs(false);
      }
    },
    [onAuthExpired, syncMeta.workspaceSheet?.sheetTitle, t.wsTokenExpired]
  );

  // Fetch user spreadsheets automatically once per session when modal opens & accessToken exists
  useEffect(() => {
    if (isOpen && accessToken && !hasFetchedDrive && !isLoadingFiles) {
      loadDriveSpreadsheets(accessToken);
    }
  }, [isOpen, accessToken, hasFetchedDrive, isLoadingFiles, loadDriveSpreadsheets]);

  // Fetch real tab names whenever selectedSpreadsheetId changes
  useEffect(() => {
    if (isOpen && accessToken && selectedSpreadsheetId) {
      loadSpreadsheetTabs(selectedSpreadsheetId, accessToken);
    }
  }, [isOpen, accessToken, selectedSpreadsheetId, loadSpreadsheetTabs]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen) return null;

  const handleSignInClick = async () => {
    setStatusMessage(null);
    setIsLoading(true);
    try {
      const token = await onGoogleSignIn();
      if (token) {
        await loadDriveSpreadsheets(token);
      }
    } catch (err: unknown) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnectAndSyncWorkspaceSheet = async (
    targetId?: string,
    targetName?: string,
    targetTab?: string
  ) => {
    if (!accessToken) {
      setStatusMessage({ type: 'error', text: t.wsTokenExpired });
      return;
    }

    const spreadsheetId = targetId || selectedSpreadsheetId;
    const spreadsheetName = targetName || selectedSpreadsheetName;
    const sheetTitle = targetTab || selectedSheetTitle;

    if (!spreadsheetId) {
      setStatusMessage({ type: 'error', text: t.wsSelectSheetLabel });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    try {
      const resp = await fetch('/api/workspace/sheets/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          spreadsheetId,
          spreadsheetName,
          sheetTitle,
        }),
      });
      const data = await resp.json();
      if (resp.status === 401 || data?.authError) {
        onAuthExpired();
        setStatusMessage({ type: 'error', text: t.wsTokenExpired });
        return;
      }
      if (!resp.ok || !data?.ok) {
        throw new Error(data?.error || `HTTP ${resp.status}`);
      }

      onSyncStudents(data.students, {
        sheetUrl: data.sheetUrl || '',
        workspaceSheet: data.workspaceSheet || null,
        lastSyncedAt: data.lastSyncedAt,
        lastSyncStatus: data.lastSyncStatus,
        lastSyncMessage: data.lastSyncMessage,
      });

      setStatusMessage({
        type: 'success',
        text: `${t.syncSuccessMsg} (${data.processedCount} ${t.syncResponsesProcessed}, ${data.addedCount} ${t.syncNewDataAdded}).`,
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : t.syncErrorMsg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDisconnectWorkspaceSheet = async () => {
    if (!accessToken) {
      setStatusMessage({ type: 'error', text: t.wsTokenExpired });
      return;
    }
    setIsLoading(true);
    setStatusMessage(null);
    try {
      const resp = await fetch('/api/workspace/sheets/disconnect', {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const data = await resp.json();
      if (resp.status === 401 || data?.authError) {
        onAuthExpired();
        setStatusMessage({ type: 'error', text: t.wsTokenExpired });
        return;
      }
      if (!resp.ok || !data?.ok) {
        throw new Error(data?.error || `HTTP ${resp.status}`);
      }
      setSelectedSpreadsheetId('');
      setSelectedSpreadsheetName('');
      setSelectedSheetTitle('');
      setTabs([]);
      onSyncStudents([], {
        workspaceSheet: null,
        isSheetConnected: Boolean(data.isSheetConnected),
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : t.syncErrorMsg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncFromUrl = async () => {
    const trimmed = sheetUrl.trim();
    if (!trimmed) {
      setStatusMessage({
        type: 'error',
        text: t.syncInvalidUrlError,
      });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    try {
      // If user is signed in and pasted a standard Google Sheet URL, prefer Sheets API directly
      if (accessToken && /docs\.google\.com\/spreadsheets\/d\//i.test(trimmed) && !/\/d\/e\//i.test(trimmed)) {
        const resp = await fetch('/api/workspace/sheets/sync', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ urlOrId: trimmed }),
        });
        const data = await resp.json();
        if (resp.ok && data?.ok) {
          onSyncStudents(data.students, {
            sheetUrl: data.sheetUrl || '',
            workspaceSheet: data.workspaceSheet || null,
            lastSyncedAt: data.lastSyncedAt,
            lastSyncStatus: data.lastSyncStatus,
            lastSyncMessage: data.lastSyncMessage,
          });
          setStatusMessage({
            type: 'success',
            text: `${t.syncSuccessMsg} (${data.processedCount} ${t.syncResponsesProcessed}, ${data.addedCount} ${t.syncNewDataAdded}).`,
          });
          setIsLoading(false);
          return;
        }
      }

      if (!accessToken) {
        throw new Error(t.wsTokenExpired);
      }

      const response = await fetch('/api/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ sheetUrl: trimmed }),
      });

      const data = await response.json();
      if (response.status === 401 || data?.authError) {
        onAuthExpired();
        throw new Error(t.wsTokenExpired);
      }
      if (!response.ok || !data.ok) {
        if (data?.error === 'GOOGLE_FORM_URL_NOT_SHEET') {
          throw new Error(t.syncFormRedirectNote);
        }
        throw new Error(data?.error || `HTTP error ${response.status}`);
      }

      onSyncStudents(data.students, {
        sheetUrl: data.sheetUrl,
        isSheetConnected: Boolean(data.isSheetConnected ?? data.sheetUrl),
        lastSyncedAt: data.lastSyncedAt,
        lastSyncStatus: data.lastSyncStatus,
        lastSyncMessage: data.lastSyncMessage,
      });

      setStatusMessage({
        type: 'success',
        text: `${t.syncSuccessMsg} (${data.processedCount} ${t.syncResponsesProcessed}, ${data.addedCount} ${t.syncNewDataAdded}).`,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setStatusMessage({
        type: 'error',
        text: message || t.syncErrorMsg,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    if (!accessToken) {
      input.value = '';
      setStatusMessage({ type: 'error', text: t.wsTokenExpired });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const csvText = event.target?.result as string;
        const response = await fetch('/api/sync/csv', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ csvText }),
        });

        const data = await response.json();
        if (response.status === 401 || data?.authError) {
          onAuthExpired();
          throw new Error(t.wsTokenExpired);
        }
        if (!response.ok || !data.ok) {
          throw new Error(data?.error || t.syncInvalidCsvError);
        }

        onSyncStudents(data.students, {
          sheetUrl: data.sheetUrl,
          isSheetConnected: Boolean(data.isSheetConnected ?? data.sheetUrl),
          workspaceSheet: data.workspaceSheet,
          lastSyncedAt: data.lastSyncedAt,
          lastSyncStatus: data.lastSyncStatus,
          lastSyncMessage: data.lastSyncMessage,
        });

        setStatusMessage({
          type: 'success',
          text: `${data.processedCount} ${t.syncCsvImportSuccess} (${data.addedCount} ${t.syncNewDataAdded})!`,
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        setStatusMessage({
          type: 'error',
          text: `${t.syncCsvReadError}: ${message}`,
        });
      } finally {
        input.value = '';
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
      input.value = '';
      setIsLoading(false);
      setStatusMessage({ type: 'error', text: t.syncCsvReadError });
    };
    reader.readAsText(file);
  };

  const filteredDriveFiles = driveFiles.filter((f) =>
    f.name.toLowerCase().includes(sheetSearch.trim().toLowerCase())
  );

  useEffect(() => {
    if (
      sheetSearch.trim() &&
      filteredDriveFiles.length > 0 &&
      !filteredDriveFiles.some((f) => f.id === selectedSpreadsheetId)
    ) {
      setSelectedSpreadsheetId(filteredDriveFiles[0].id);
      setSelectedSpreadsheetName(filteredDriveFiles[0].name);
      setTabs([]);
      setSelectedSheetTitle('');
    }
  }, [sheetSearch, filteredDriveFiles, selectedSpreadsheetId]);

  return (
    <div
      onClick={() => {
        if (!isLoading) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/30 text-emerald-400 flex items-center justify-center shrink-0">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold font-display truncate">{t.syncModalTitle}</h3>
              <p className="text-xs text-slate-400 mt-0.5 truncate">{t.syncModalSub}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center overflow-x-auto border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 pt-3 gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => setActiveTab('live')}
            className={`pb-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'live'
                ? 'border-red-600 text-red-600 dark:text-red-400 font-bold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.syncTabLive}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`pb-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'upload'
                ? 'border-red-600 text-red-600 dark:text-red-400 font-bold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.syncTabUpload}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className={`pb-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'form'
                ? 'border-red-600 text-red-600 dark:text-red-400 font-bold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t.syncTabForm}
          </button>
        </div>

        {/* Content body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs">
          {/* Status Message */}
          {statusMessage && (
            <div
              className={`p-3 rounded-xl flex items-start gap-2.5 ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-900 dark:text-red-200'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 font-medium leading-relaxed">{statusMessage.text}</div>
            </div>
          )}

          {/* TAB 1: Direct Google Sheets OAuth + Public CSV URL Fallback */}
          {activeTab === 'live' && (
            <div className="space-y-4">
              {/* Connected Sheet Status Banner */}
              {(syncMeta.workspaceSheet || syncMeta.sheetUrl || syncMeta.isSheetConnected) && (
                <div
                  className={`p-3.5 rounded-xl border space-y-2 ${
                    syncMeta.workspaceSheet
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/50 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50/80 dark:bg-amber-950/25 border-amber-200 dark:border-amber-900/50 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-semibold min-w-0">
                      <Radio
                        className={`w-4 h-4 animate-pulse shrink-0 ${
                          syncMeta.workspaceSheet
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}
                      />
                      <span className="truncate">
                        {syncMeta.workspaceSheet
                          ? `${t.wsConnectedLabel}: ${syncMeta.workspaceSheet.spreadsheetName} (${syncMeta.workspaceSheet.sheetTitle})`
                          : t.syncAutoActiveDesc}
                      </span>
                    </div>
                    {syncMeta.lastSyncedAt && (
                      <span
                        className={`text-[11px] shrink-0 ${
                          syncMeta.workspaceSheet
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {t.syncLastUpdated}: {new Date(syncMeta.lastSyncedAt).toLocaleTimeString()}
                      </span>
                    )}
                  </div>
                  {!syncMeta.workspaceSheet && (
                    <p className="text-[11px] text-amber-800/90 dark:text-amber-200/90 leading-relaxed">
                      {t.syncReadOnlyCsvNote}
                    </p>
                  )}

                  {syncMeta.workspaceSheet && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {accessToken && (
                        <button
                          type="button"
                          disabled={isLoading}
                          onClick={() =>
                            handleConnectAndSyncWorkspaceSheet(
                              syncMeta.workspaceSheet!.spreadsheetId,
                              syncMeta.workspaceSheet!.spreadsheetName,
                              syncMeta.workspaceSheet!.sheetTitle
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
                          <span>{t.syncBtnNow}</span>
                        </button>
                      )}
                      {syncMeta.workspaceSheet.webViewLink && (
                        <a
                          href={syncMeta.workspaceSheet.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/60 font-semibold text-[11px]"
                        >
                          <span>Google Sheets</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={handleDisconnectWorkspaceSheet}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800 text-[11px] font-medium cursor-pointer"
                      >
                        <Unlink className="w-3 h-3" />
                        <span>{t.wsDisconnectBtn}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Direct Google Workspace OAuth Section */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{t.wsConnectTitle}</span>
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {t.wsConnectDesc}
                    </p>
                  </div>
                </div>

                {!accessToken ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <GoogleSignInButton
                      onClick={handleSignInClick}
                      disabled={isLoading}
                      label={t.wsSignInGoogle}
                    />
                    {googleUser && (
                      <span className="text-[11px] text-amber-700 dark:text-amber-300 font-medium">
                        {t.wsTokenExpired}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3 pt-1">
                    {/* Signed-in Google Account bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-[11px] shrink-0">
                          {(googleUser?.displayName || googleUser?.email || 'G').charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {t.wsSignedInAs}
                          </div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {googleUser?.email || googleUser?.displayName}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onGoogleLogout}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-semibold cursor-pointer"
                      >
                        <LogOut className="w-3 h-3" />
                        <span>{t.wsSignOut}</span>
                      </button>
                    </div>

                    {/* Google Drive Spreadsheet Picker */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label className="font-semibold text-slate-800 dark:text-slate-200">
                          {t.wsSelectSheetLabel}
                        </label>
                        <button
                          type="button"
                          disabled={isLoadingFiles}
                          onClick={() => loadDriveSpreadsheets(accessToken)}
                          className="text-[11px] text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1 font-semibold cursor-pointer disabled:opacity-50"
                        >
                          <RefreshCw className={`w-3 h-3 ${isLoadingFiles ? 'animate-spin' : ''}`} />
                          <span>Refresh Drive</span>
                        </button>
                      </div>

                      {isLoadingFiles ? (
                        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 flex items-center gap-2">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                          <span>{t.wsLoadingSheets}</span>
                        </div>
                      ) : driveFiles.length === 0 ? (
                        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500">
                          {t.wsNoSheetsFound}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {driveFiles.length > 6 && (
                            <div className="relative">
                              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
                              <input
                                type="text"
                                value={sheetSearch}
                                onChange={(e) => setSheetSearch(e.target.value)}
                                placeholder={t.wsSearchSheetPlaceholder}
                                className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                              />
                            </div>
                          )}

                          <select
                            value={selectedSpreadsheetId}
                            onChange={(e) => {
                              const id = e.target.value;
                              const file = driveFiles.find((f) => f.id === id);
                              setSelectedSpreadsheetId(id);
                              setSelectedSpreadsheetName(file?.name || '');
                              setTabs([]);
                              setSelectedSheetTitle('');
                            }}
                            className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                          >
                            {filteredDriveFiles.map((file) => (
                              <option key={file.id} value={file.id}>
                                {file.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Tab Selector */}
                    {selectedSpreadsheetId && (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                        <div className="sm:col-span-6">
                          <label className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                            {t.wsSelectTabLabel}
                          </label>
                          <select
                            value={selectedSheetTitle}
                            disabled={isLoadingTabs || tabs.length === 0}
                            onChange={(e) => setSelectedSheetTitle(e.target.value)}
                            className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-60"
                          >
                            {isLoadingTabs ? (
                              <option value="">Loading tabs...</option>
                            ) : (
                              tabs.map((tab) => (
                                <option key={tab.sheetId} value={tab.title}>
                                  {tab.title}
                                </option>
                              ))
                            )}
                          </select>
                        </div>

                        <div className="sm:col-span-6">
                          <button
                            type="button"
                            disabled={isLoading || isLoadingTabs || !selectedSpreadsheetId}
                            onClick={() => handleConnectAndSyncWorkspaceSheet()}
                            className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            <Link2 className="w-3.5 h-3.5" />
                            <span>{isLoading ? t.formModalSyncing : t.wsConnectSyncBtn}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {t.wsAutoSyncNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Public CSV URL Fallback */}
              <div className="p-4 rounded-xl bg-slate-50/70 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-800">
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t.wsOrPasteUrlLabel}
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    value={sheetUrl}
                    onChange={(e) => setSheetUrl(e.target.value)}
                    placeholder={t.syncSheetUrlPlaceholder}
                    className="flex-1 min-w-0 p-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 font-mono text-xs"
                  />
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleSyncFromUrl}
                    className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                    <span>{isLoading ? t.formModalSyncing : t.syncBtnNow}</span>
                  </button>
                </div>
              </div>

              {/* Instructions Guide */}
              <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 text-amber-950 dark:text-amber-200 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-100">
                  <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{t.syncHowItWorksTitle}</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-[11px] leading-relaxed text-amber-900/90 dark:text-amber-200/90">
                  <li>
                    <a
                      href={FORM_EDIT_RESPONSES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold hover:text-amber-950"
                    >
                      {t.formModalAdminLink}
                    </a>{' '}
                    {t.syncStep1}
                  </li>
                  <li>{t.syncStep2}</li>
                  <li>{t.syncStep3}</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: Upload CSV Response */}
          {activeTab === 'upload' && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-red-500 dark:hover:border-red-400 rounded-2xl p-6 sm:p-8 text-center transition-colors bg-slate-50/50 dark:bg-slate-800/30">
                <FileSpreadsheet className="w-10 h-10 text-red-600 dark:text-red-400 mx-auto mb-3" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                  {t.syncUploadTitle}
                </h4>
                <p className="text-slate-500 dark:text-slate-400 text-xs max-w-md mx-auto mb-4 leading-relaxed">
                  {t.syncUploadDesc}
                </p>

                <label className="inline-flex items-center gap-2 px-4 py-2 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg shadow-xs cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>{t.formModalSelectCsv}</span>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1">
                <span>{t.syncFormatHint}</span>
                <span>{t.syncAutoMergeHint}</span>
              </div>
            </div>
          )}

          {/* TAB 3: Fill Google Form */}
          {activeTab === 'form' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">
                    {t.formModalOfficialTitle}
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                    {t.formModalOfficialDesc}
                  </p>
                </div>
                <a
                  href={FORM_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg flex items-center justify-center gap-1.5 shrink-0 transition-colors"
                >
                  <span>{t.syncOpenFormBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Embedded Form Preview Frame */}
              <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white">
                <iframe
                  src={FORM_VIEW_URL}
                  width="100%"
                  height="100%"
                  title="Google Form Embed"
                  className="w-full h-full border-0"
                >
                  Form
                </iframe>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <a
            href={FORM_EDIT_RESPONSES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-red-600 dark:text-red-400 hover:underline flex items-center gap-1 font-medium truncate"
          >
            <span className="truncate">{t.formModalAdminLink}</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-semibold bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors cursor-pointer shrink-0"
          >
            {t.closeModalBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
