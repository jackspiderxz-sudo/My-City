import React, {useState} from 'react';
import {Check, Copy, PhoneCall, X} from 'lucide-react';
import {EMERGENCY_CONTACTS, type Language} from '../data/dindigulData';

interface EmergencyModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  language,
  onClose,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = async (id: string, number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#071A2E]/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[85vh] flex flex-col bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" />
        </div>

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="emergency-modal-title"
              className="text-base sm:text-lg font-bold text-[#0A2540]"
            >
              {language === 'ta'
                ? 'திண்டுக்கல் மாவட்ட அவசர உதவி எண்கள்'
                : 'Dindigul District Emergency Helplines'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'ta'
                ? 'நேரடி அழைப்பிற்கு எண்ணைத் தட்டவும் · 24 மணி நேர சேவை'
                : 'Tap any helpline to dial immediately · 24x7 toll-free support'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'மூடு' : 'Close'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Contacts List */}
        <div className="overflow-y-auto divide-y divide-slate-100 px-6 py-2">
          {EMERGENCY_CONTACTS.map((contact) => (
            <div
              key={contact.id}
              className="py-3.5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#0A2540]">
                  {language === 'ta' ? contact.taLabel : contact.enLabel}
                </div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {language === 'ta' ? contact.taDesc : contact.enDesc}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(contact.id, contact.number)}
                  aria-label={
                    language === 'ta'
                      ? `${contact.number} நகலெடு`
                      : `Copy ${contact.number}`
                  }
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0A2540] transition-colors"
                >
                  {copiedId === contact.id ? (
                    <Check className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={`tel:${contact.number}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] text-white text-sm font-semibold font-mono-tabular transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{contact.number}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-sm font-semibold transition-colors"
          >
            {language === 'ta' ? 'மூடு' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
