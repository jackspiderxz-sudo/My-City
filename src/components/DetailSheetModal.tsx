import React, {useEffect} from 'react';
import {X} from 'lucide-react';
import type {Language} from '../data/superAppData';

interface DetailSheetModalProps {
  isOpen: boolean;
  language: Language;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const DetailSheetModal: React.FC<DetailSheetModalProps> = ({
  isOpen,
  language,
  title,
  subtitle,
  onClose,
  children,
  footer,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#04101E]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl max-h-[88vh] flex flex-col bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#D4AF37]/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center bg-[#0A2540]">
          <div className="w-10 h-1.5 rounded-full bg-white/30" />
        </div>

        {/* Executive Dark Navy Header */}
        <div className="px-5 py-4 bg-[#0A2540] text-white border-b-2 border-[#D4AF37] flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2
              id="detail-sheet-title"
              className="font-display text-base sm:text-lg font-bold text-white leading-snug"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-[#F3D36B] mt-0.5 leading-snug">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'மூடு' : 'Close'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-slate-800">
          {children}
        </div>

        {/* Optional Fixed Footer */}
        {footer && (
          <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 shrink-0 pb-safe">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
