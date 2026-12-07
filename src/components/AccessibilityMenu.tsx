import React, {useEffect, useRef, useState} from 'react';
import {Contrast, RotateCcw, Type} from 'lucide-react';
import type {Language} from '../data/dindigulData';

export type FontScale = 'sm' | 'md' | 'lg';

interface AccessibilityMenuProps {
  language: Language;
  fontScale: FontScale;
  highContrast: boolean;
  onChangeFontScale: (scale: FontScale) => void;
  onToggleHighContrast: () => void;
  onResetAccessibility: () => void;
}

export const AccessibilityMenu: React.FC<AccessibilityMenuProps> = ({
  language,
  fontScale,
  highContrast,
  onChangeFontScale,
  onToggleHighContrast,
  onResetAccessibility,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const isModified = fontScale !== 'md' || highContrast;

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          language === 'ta'
            ? 'அணுகல் கருவிகள் (Sugamya / GIGW)'
            : 'Accessibility Toolbar (Sugamya / GIGW)'
        }
        title={
          language === 'ta'
            ? 'எழுத்து அளவு & மாறுபாடு (Sugamya)'
            : 'Text Size & High Contrast (GIGW)'
        }
        className={`inline-flex items-center justify-center gap-1 min-h-[36px] min-w-[36px] px-2 sm:px-2.5 rounded-full text-xs font-bold border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
          isModified || open
            ? 'bg-[#D4AF37] text-[#0A2540] border-[#D4AF37]'
            : 'bg-white/10 hover:bg-white/20 text-[#F3D36B] border-[#D4AF37]/45'
        }`}
      >
        <Type className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="font-mono-tabular text-[11px]">Aa</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={
            language === 'ta'
              ? 'சுகம்யா அணுகல் அமைப்புகள்'
              : 'Sugamya Accessibility Settings'
          }
          className="absolute right-0 mt-2.5 w-64 rounded-2xl bg-[#0A2540] text-white border-2 border-[#D4AF37] shadow-2xl p-4 z-50 space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/15">
            <div>
              <div className="text-xs font-bold text-[#F3D36B]">
                {language === 'ta'
                  ? 'சுகம்யா அணுகல் (GIGW)'
                  : 'Sugamya Accessibility'}
              </div>
              <div className="text-[10.5px] text-slate-300">
                {language === 'ta'
                  ? 'எழுத்து அளவு & அதிக மாறுபாடு'
                  : 'Font scaling & contrast mode'}
              </div>
            </div>
            {isModified && (
              <button
                type="button"
                onClick={onResetAccessibility}
                aria-label={language === 'ta' ? 'மீட்டமை' : 'Reset accessibility'}
                className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-slate-200"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* A- | A | A+ Font Scaling */}
          <div>
            <div className="text-[11px] font-semibold text-slate-300 mb-1.5">
              {language === 'ta' ? 'எழுத்து அளவு' : 'Text Size'}
            </div>
            <div
              role="group"
              aria-label={language === 'ta' ? 'எழுத்து அளவு' : 'Font size'}
              className="grid grid-cols-3 gap-1.5"
            >
              {(
                [
                  {id: 'sm', label: 'A-'},
                  {id: 'md', label: 'A'},
                  {id: 'lg', label: 'A+'},
                ] as const
              ).map((opt) => {
                const active = fontScale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeFontScale(opt.id)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-xl font-mono-tabular text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-[#D4AF37] text-[#0A2540] border-[#D4AF37]'
                        : 'bg-[#061526] text-white border-white/20 hover:border-[#D4AF37]/60'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* High-Contrast Toggle */}
          <div className="pt-1">
            <button
              type="button"
              onClick={onToggleHighContrast}
              aria-pressed={highContrast}
              className={`w-full min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center justify-between gap-2 transition-colors ${
                highContrast
                  ? 'bg-[#FFD700] text-black border-[#FFD700]'
                  : 'bg-[#061526] text-white border-white/20 hover:border-[#D4AF37]/60'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Contrast className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ta'
                    ? 'அதிக மாறுபாடு (High Contrast)'
                    : 'High-Contrast Mode'}
                </span>
              </span>
              <span className="font-mono-tabular text-[10.5px]">
                {highContrast
                  ? language === 'ta'
                    ? 'இயக்கம்'
                    : 'ON'
                  : language === 'ta'
                    ? 'நிறுத்தம்'
                    : 'OFF'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
