import React from 'react';
import { Info } from 'lucide-react';
import { Translations } from '../i18n/translations';

interface MethodologyDisclaimerProps {
  t: Translations;
}

export const MethodologyDisclaimer: React.FC<MethodologyDisclaimerProps> = ({ t }) => {
  return (
    <section className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-50/80 via-slate-50/40 to-white dark:from-amber-950/35 dark:via-slate-900 dark:to-slate-900 border border-amber-200/70 dark:border-amber-900/50 rounded-2xl p-6 transition-colors">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-500/70 via-amber-400/25 to-transparent dark:from-amber-400/60 dark:via-amber-500/20" />
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100/80 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-800/80 flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0 mt-0.5">
            <Info className="w-5 h-5" />
          </div>

          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-base font-bold font-display text-slate-900 dark:text-slate-50">
                {t.methodologyTitle}
              </h4>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">·</span>
              <span className="text-xs font-medium text-amber-800 dark:text-amber-300">
                PUSPITUR
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.methodologyDesc}
            </p>

            <p className="pt-2 border-t border-amber-200/60 dark:border-slate-800 text-[11px] sm:text-xs text-amber-800 dark:text-amber-300/90 font-medium leading-relaxed">
              {t.methodologyNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
