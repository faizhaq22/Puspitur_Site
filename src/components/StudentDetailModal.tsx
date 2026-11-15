import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import QRCode from 'qrcode';
import { Student } from '../types/student';
import {
  X,
  Mail,
  Building2,
  MapPin,
  Calendar,
  ExternalLink,
  BookOpen,
  Sparkles,
  Award,
  QrCode,
  Download,
  Smartphone,
  Check,
  UserCheck,
} from 'lucide-react';
import { Translations, translateCluster, translateGender } from '../i18n/translations';

interface StudentDetailModalProps {
  student: Student | null;
  onClose: () => void;
  t: Translations;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({
  student,
  onClose,
  t,
}) => {
  const [activeTab, setActiveTab] = useState<'dossier' | 'qr'>('dossier');
  const [qrType, setQrType] = useState<'vcard' | 'email' | 'academic'>('vcard');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [hasCopied, setHasCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveTab('dossier');
    setHasCopied(false);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [student?.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const emailSubject = student
    ? encodeURIComponent(`${t.emailSubjectPrefix}: ${student.major}`)
    : '';
  const emailBody = student
    ? encodeURIComponent(
        `${t.emailBodyIntro.replace('{name}', student.name).replace('{university}', student.university)}\n\n${t.emailBodyInterest.replace('{focus}', student.researchFocus || student.major)}\n\n${t.emailBodyClosing}`
      )
    : '';
  const mailtoUrl =
    student && student.email
      ? `mailto:${student.email}?subject=${emailSubject}&body=${emailBody}`
      : '';

  // Generate QR Code dynamically
  useEffect(() => {
    if (!student) return;

    let payload = '';

    if (qrType === 'vcard') {
      payload = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${student.name}`,
        `ORG:${student.university}`,
        `TITLE:${student.degree} - ${student.major}`,
        student.email ? `EMAIL;TYPE=INTERNET:${student.email}` : '',
        student.academicWeb || student.googleScholar || student.linkedin
          ? `URL:${student.academicWeb || student.googleScholar || student.linkedin}`
          : '',
        `NOTE:${student.degree} - ${student.university} (${student.cityTurkey}). ${t.researchLabelShort}: ${student.researchFocus || student.major}`,
        'END:VCARD',
      ]
        .filter(Boolean)
        .join('\n');
    } else if (qrType === 'email') {
      payload = mailtoUrl || `mailto:`;
    } else {
      payload =
        student.academicWeb ||
        student.googleScholar ||
        student.linkedin ||
        mailtoUrl ||
        student.name;
    }

    QRCode.toDataURL(payload, {
      width: 320,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error('Failed to generate QR:', err));
  }, [student, qrType, mailtoUrl, t]);

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = `QR_${student?.name.replace(/\s+/g, '_') || 'scholar'}_${qrType}.png`;
    a.click();
  };

  const handleCopyContact = async () => {
    if (!student) return;
    const text = `${student.name} (${student.degree} ${student.major})\n${student.university}, ${student.cityTurkey}\nEmail: ${student.email || '-'}\n${t.researchLabelShort}: ${student.researchFocus || '-'}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setHasCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setHasCopied(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {student && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Header banner */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold font-display shadow-inner ${
                  student.degree === 'S3'
                    ? 'bg-amber-600/30 text-amber-300 ring-1 ring-amber-400/40'
                    : 'bg-blue-600/30 text-blue-300 ring-1 ring-blue-400/40'
                }`}
              >
                {student.degree}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-bold font-display tracking-tight text-white">
                    {student.name}
                  </h2>
                </div>
                <p className="text-sm text-slate-300 mt-0.5">
                  {student.major}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                  <span>{translateCluster(student.disciplineCluster, t)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.intakeCohort} {student.intakeYear}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* QR Toggle Button */}
              <button
                type="button"
                onClick={() => setActiveTab(activeTab === 'dossier' ? 'qr' : 'dossier')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === 'qr'
                    ? 'bg-red-700 text-white shadow-xs'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title={t.qrModalBtn}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.qrModalBtn}</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label={t.closeModalBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Modal body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <AnimatePresence mode="wait">
          {/* TAB 1: ACADEMIC DOSSIER */}
          {activeTab === 'dossier' && (
            <motion.div
              key="dossier"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Institution & Origin Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* University in Turkey */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <Building2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    <span className="font-semibold uppercase tracking-wider text-[10px]">
                      {t.modalInstitusiTR}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {student.university}
                  </div>
                  {student.faculty && (
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {t.modalFaculty}: {student.faculty}
                    </div>
                  )}
                  <div className="text-xs font-medium text-red-700 dark:text-red-400 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {student.cityTurkey}, Türkiye
                  </div>
                </div>

                {/* Origin in Indonesia */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="font-semibold uppercase tracking-wider text-[10px]">
                      {t.modalAsalID}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {student.cityOrigin || t.addCityID}
                  </div>
                  <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium mt-1">
                    {t.colProvince}: {student.provinceOrigin}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.modalGender}: {translateGender(student.gender, t)}
                  </div>
                </div>
              </div>

              {/* Research Focus */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-amber-500" />
                  <span className="font-semibold uppercase tracking-wider text-[10px]">
                    {t.modalResearchFocus}
                  </span>
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  {student.researchFocus || student.major}
                </p>

                {student.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                    {student.keywords.map((kw, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-xs rounded bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Collaboration Status banner */}
              <div
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 ${
                  student.readyToCollaborate
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-slate-100 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles
                    className={`w-4 h-4 shrink-0 ${
                      student.readyToCollaborate ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                    }`}
                  />
                  <div className="text-xs">
                    <span className="font-semibold block">
                      {student.readyToCollaborate
                        ? t.modalCollabReadyTitle
                        : t.modalCollabNotReadyTitle}
                    </span>
                    <span className="text-[11px] opacity-80">
                      {student.readyToCollaborate
                        ? t.modalCollabReadyDesc
                        : t.modalCollabNotReadyDesc}
                    </span>
                  </div>
                </div>
              </div>

              {/* Academic Profile Links */}
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2.5">
                  {t.modalAcademicProfiles}
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {student.googleScholar ? (
                    <a
                      href={student.googleScholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-800 transition-colors"
                    >
                      <Award className="w-3.5 h-3.5" />
                      Google Scholar
                      <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                    </a>
                  ) : null}

                  {student.linkedin ? (
                    <a
                      href={student.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/50 border border-sky-200 dark:border-sky-800 transition-colors"
                    >
                      LinkedIn
                      <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                    </a>
                  ) : null}

                  {student.academicWeb ? (
                    <a
                      href={student.academicWeb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/50 border border-purple-200 dark:border-purple-800 transition-colors"
                    >
                      ORCID / ResearchGate
                      <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                    </a>
                  ) : null}

                  {!student.googleScholar && !student.linkedin && !student.academicWeb && (
                    <span className="text-xs text-slate-400 dark:text-slate-500 italic">
                      {t.modalNoAcademicLinks}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: QR CODE GENERATOR FOR MOBILE & PROFESSIONAL ACCESS */}
          {activeTab === 'qr' && (
            <motion.div
              key="qr"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              {/* Type Switcher */}
              <div className="flex items-center justify-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setQrType('vcard')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    qrType === 'vcard'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  {t.qrVCardTab}
                </button>
                <button
                  type="button"
                  onClick={() => setQrType('email')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    qrType === 'email'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  {t.qrEmailTab}
                </button>
                <button
                  type="button"
                  onClick={() => setQrType('academic')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    qrType === 'academic'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  {t.qrAcademicTab}
                </button>
              </div>

              {/* QR Display Frame */}
              <div className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/80 dark:border-slate-800 text-center">
                <div className="p-3 bg-white rounded-2xl shadow-md border border-slate-200/80 dark:border-slate-700">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`QR Code ${student.name}`}
                      className="w-48 h-48 sm:w-56 sm:h-56 object-contain rounded-lg"
                    />
                  ) : (
                    <div className="w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center text-xs text-slate-400">
                      {t.qrGenerating}
                    </div>
                  )}
                </div>

                <div className="mt-4 max-w-sm">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {student.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {student.degree} · {student.major} · {student.university}
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-2 flex items-center justify-center gap-1.5 leading-relaxed">
                    <Smartphone className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" />
                    <span>{t.qrScanHint}</span>
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2.5 mt-5">
                  <button
                    type="button"
                    onClick={handleDownloadQR}
                    className="flex items-center gap-1.5 px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.qrDownload}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyContact}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {hasCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{t.btnCopied}</span>
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>{t.btnCopyProfile}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
          </AnimatePresence>
        </div>

        {/* Modal footer CTAs */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>{t.modalRegisteredDate}: {(student.timestamp || '').split(' ')[0] || '2026'}</span>
          </div>

          <div className="flex items-center gap-2">
            {student.email && (
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-red-700 hover:bg-red-800 text-white shadow-sm transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{t.modalBtnEmail}</span>
              </a>
            )}
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
