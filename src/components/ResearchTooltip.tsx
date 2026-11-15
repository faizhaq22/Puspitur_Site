import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from '../types/student';
import { Sparkles, BookOpen, Building2 } from 'lucide-react';
import { Translations } from '../i18n/translations';

interface ResearchTooltipProps {
  student: Student;
  children: React.ReactNode;
  t: Translations;
  className?: string;
}

export const ResearchTooltip: React.FC<ResearchTooltipProps> = ({
  student,
  children,
  t,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsOpen(true);
    }, 150);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}

      <AnimatePresence>
      {isOpen && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: 4, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.97 }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="absolute left-0 bottom-full mb-2 z-50 w-72 sm:w-80 p-3.5 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700/80 text-xs pointer-events-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-slate-800">
            <div className="min-w-0">
              <span className="font-bold text-white text-xs block truncate">
                {student.name}
              </span>
              <span className="text-[11px] text-slate-300 flex items-center gap-1 truncate mt-0.5">
                <Building2 className="w-3 h-3 text-red-400 shrink-0" />
                {student.university} ({student.cityTurkey})
              </span>
            </div>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                student.degree === 'S3'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
              }`}
            >
              {student.degree}
            </span>
          </div>

          {/* Research Focus Summary */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
              <BookOpen className="w-3 h-3" />
              <span>{t.tooltipResearchFocus}</span>
            </div>
            <p className="text-[11px] text-slate-200 leading-relaxed font-normal bg-slate-800/80 p-2 rounded-lg border border-slate-700/50">
              {student.researchFocus || student.major}
            </p>
          </div>

          {/* Keywords */}
          {student.keywords && student.keywords.length > 0 && (
            <div className="mt-2 pt-2 border-t border-slate-800 flex flex-wrap gap-1">
              {student.keywords.slice(0, 4).map((kw, i) => (
                <span
                  key={i}
                  className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
                >
                  #{kw}
                </span>
              ))}
            </div>
          )}

          {/* Collab Status Tag */}
          <div className="mt-2.5 flex items-center gap-1.5 text-[10px] text-emerald-400 font-medium">
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>
              {student.readyToCollaborate
                ? t.tooltipReadyCollab
                : t.tooltipNotReadyCollab}
            </span>
          </div>

          {/* Tiny arrow */}
          <div className="absolute top-full left-6 -mt-1 border-4 border-transparent border-t-slate-900" />
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};
