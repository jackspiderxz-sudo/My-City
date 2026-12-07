import React from 'react';
import {PhoneCall, ShieldAlert} from 'lucide-react';
import {EMERGENCY_CONTACTS, type Language} from '../data/dindigulData';

interface EmergencyMatrixProps {
  language: Language;
  onOpenAllEmergency: () => void;
}

export const EmergencyMatrix: React.FC<EmergencyMatrixProps> = ({
  language,
  onOpenAllEmergency,
}) => {
  const matrixContacts = EMERGENCY_CONTACTS.filter((c) => c.inMatrix);

  return (
    <section
      aria-labelledby="sos-matrix-heading"
      className="glass-card-dark rounded-2xl p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldAlert className="w-5 h-5 text-[#F3D36B] shrink-0" aria-hidden="true" />
          <h2
            id="sos-matrix-heading"
            className="font-display text-sm sm:text-base font-bold text-white truncate"
          >
            {language === 'ta'
              ? 'அவசர உதவி எண்கள் (உடனடி அழைப்பு)'
              : '24x7 Emergency SOS Matrix (One-Tap Dial)'}
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenAllEmergency}
          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F3D36B] text-[11.5px] sm:text-xs font-semibold border border-[#D4AF37]/40 transition-colors whitespace-nowrap shrink-0"
        >
          {language === 'ta' ? 'மேலும் எண்கள்' : 'All Helplines'}
        </button>
      </div>

      {/* Strict 3-Column x 2-Row Maroon & Gold Matrix (Zero Horizontal Clipping) */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {matrixContacts.map((contact) => (
          <a
            key={contact.id}
            href={`tel:${contact.number}`}
            className="group min-h-[76px] sm:min-h-[84px] rounded-xl bg-gradient-to-br from-[#6B1D2F] to-[#4E1321] hover:from-[#7F2237] hover:to-[#5C1727] active:scale-[0.98] border border-[#D4AF37]/55 p-2.5 sm:p-3.5 flex flex-col items-center justify-center text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <div className="inline-flex items-center gap-1 text-[#F3D36B] font-mono-tabular text-base sm:text-xl font-bold leading-none">
              <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>{contact.number}</span>
            </div>
            <div className="mt-1.5 text-[11px] sm:text-xs font-semibold text-white leading-tight line-clamp-1">
              {language === 'ta' ? contact.taLabel : contact.enLabel}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
