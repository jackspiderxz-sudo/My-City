import React, {useEffect, useState} from 'react';
import {
  ArrowUpRight,
  BookOpenCheck,
  CheckSquare,
  ListChecks,
  Square,
  X,
} from 'lucide-react';
import {
  CITIZEN_APPLICATION_GUIDES,
  type Language,
} from '../data/dindigulData';

interface ApplicationGuideModalProps {
  isOpen: boolean;
  initialGuideId?: string;
  language: Language;
  onClose: () => void;
}

export const ApplicationGuideModal: React.FC<ApplicationGuideModalProps> = ({
  isOpen,
  initialGuideId,
  language,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState(
    initialGuideId || CITIZEN_APPLICATION_GUIDES[0].id,
  );
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialGuideId) {
      setSelectedId(initialGuideId);
    }
  }, [initialGuideId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeGuide =
    CITIZEN_APPLICATION_GUIDES.find((g) => g.id === selectedId) ||
    CITIZEN_APPLICATION_GUIDES[0];

  const documents =
    language === 'ta' ? activeGuide.taDocuments : activeGuide.enDocuments;
  const steps = language === 'ta' ? activeGuide.taSteps : activeGuide.enSteps;

  const toggleDoc = (docKey: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docKey]: !prev[docKey],
    }));
  };

  const checkedCount = documents.filter(
    (_, idx) => checkedDocs[`${activeGuide.id}-${idx}`],
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061526]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[90vh] flex flex-col bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#D4AF37]/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center bg-[#0A2540]">
          <div className="w-10 h-1.5 rounded-full bg-white/30" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#0A2540] text-white border-b-2 border-[#D4AF37] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#061526] border border-[#D4AF37]/70 flex items-center justify-center text-[#F3D36B] shrink-0">
              <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="application-guide-title"
                className="font-display text-base sm:text-lg font-bold truncate"
              >
                {language === 'ta'
                  ? 'தேவையான ஆவணங்கள் & விண்ணப்ப வழிகாட்டி'
                  : 'Required Documents & Application Steps'}
              </h2>
              <p className="text-[11px] text-[#F3D36B] truncate">
                {language === 'ta'
                  ? 'திண்டுக்கல் மாவட்ட குடிமக்கள் விரைவு வழிகாட்டி'
                  : 'Dindigul District Citizen Quick-Guide Checklist'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'மூடு' : 'Close'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Service Selector Tabs */}
        <div className="px-4 sm:px-6 py-3 bg-slate-100 border-b border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          {CITIZEN_APPLICATION_GUIDES.map((guide) => {
            const isSelected = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                type="button"
                onClick={() => setSelectedId(guide.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-[#0A2540] text-[#F3D36B] border border-[#D4AF37]'
                    : 'bg-white text-slate-700 border border-slate-200 hover:text-[#0A2540]'
                }`}
              >
                {language === 'ta' ? guide.taShortTab : guide.enShortTab}
              </button>
            );
          })}
        </div>

        {/* Scrollable Checklist & Steps Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          <div>
            <div className="font-mono-tabular text-[11px] font-semibold text-[#6B1D2F]">
              {activeGuide.domain}
            </div>
            <h3 className="font-display text-lg font-bold text-[#0A2540] mt-0.5">
              {language === 'ta' ? activeGuide.taTitle : activeGuide.enTitle}
            </h3>
          </div>

          {/* Interactive Documents Checklist */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A2540]">
                <ListChecks className="w-4 h-4 text-[#6B1D2F]" aria-hidden="true" />
                <span>
                  {language === 'ta'
                    ? 'தேவையான ஆவணங்கள் (தட்டி சரிபார்க்கவும்)'
                    : 'Required Documents (Tap to Check Off)'}
                </span>
              </div>
              <span className="font-mono-tabular text-xs font-bold text-[#6B1D2F]">
                {checkedCount} / {documents.length}
              </span>
            </div>

            <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/70 px-3">
              {documents.map((doc, idx) => {
                const key = `${activeGuide.id}-${idx}`;
                const checked = !!checkedDocs[key];
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => toggleDoc(key)}
                      aria-pressed={checked}
                      className="w-full min-h-[46px] py-2.5 flex items-start gap-3 text-left"
                    >
                      {checked ? (
                        <CheckSquare
                          className="w-4 h-4 text-[#6B1D2F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-xs sm:text-sm leading-relaxed ${
                          checked
                            ? 'text-slate-400 line-through'
                            : 'text-slate-800 font-medium'
                        }`}
                      >
                        {doc}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Numbered Steps */}
          <div>
            <h4 className="text-xs font-bold text-[#0A2540] mb-2.5">
              {language === 'ta'
                ? 'விண்ணப்பிக்கும் படிநிலைகள்'
                : 'Step-by-Step Application Process'}
            </h4>
            <ol className="space-y-2.5">
              {steps.map((step, idx) => (
                <li
                  key={`${activeGuide.id}-step-${idx}`}
                  className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <span className="w-6 h-6 rounded-full bg-[#0A2540] text-[#F3D36B] font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5 flex-1">
            <a
              href={activeGuide.primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs sm:text-sm font-bold border border-[#D4AF37]/70 transition-colors whitespace-nowrap"
            >
              <span>
                {language === 'ta'
                  ? activeGuide.taPrimaryCta
                  : activeGuide.enPrimaryCta}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#F3D36B]" aria-hidden="true" />
            </a>

            {activeGuide.secondaryUrl && (
              <a
                href={activeGuide.secondaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/50 transition-colors whitespace-nowrap"
              >
                <span>
                  {language === 'ta'
                    ? activeGuide.taSecondaryCta
                    : activeGuide.enSecondaryCta}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#F3D36B]" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-[#0A2540] text-xs font-semibold transition-colors"
          >
            {language === 'ta' ? 'மூடு' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
