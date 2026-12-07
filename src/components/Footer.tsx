import React from 'react';
import {ArrowUpRight, QrCode, Share2} from 'lucide-react';
import type {Language} from '../data/superAppData';

interface FooterProps {
  language: Language;
  onShareApp: () => void;
  onOpenAbout: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onShareApp,
  onOpenAbout,
}) => {
  return (
    <footer className="mt-10 border-t border-[#D4AF37]/30 bg-[#061526]/90 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#F3D36B] tracking-wide">
            {language === 'ta'
              ? 'திண்டுக்கல் மாவட்ட நிர்வாகம் · அதிகாரப்பூர்வ குடிமக்கள் செயலி'
              : 'Dindigul District Administration · Citizen Super-App'}
          </div>
          <p className="text-[11px] text-slate-400">
            {language === 'ta'
              ? 'டிஜிட்டல் கூட்டாளர்: JK RD INNOVATIONS (JK Labs TN-57), திண்டுக்கல் · தரவு ஆதாரம்: dindigul.nic.in'
              : 'Digital Partner: JK RD INNOVATIONS (JK Labs TN-57), Dindigul · Official Data Source: dindigul.nic.in'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenAbout}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-[#F3D36B] border border-[#D4AF37]/40 transition-colors"
          >
            <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'ta' ? 'QR & தகவல்' : 'Demo QR'}</span>
          </button>

          <button
            type="button"
            onClick={onShareApp}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white border border-white/15 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-[#F3D36B]" aria-hidden="true" />
            <span>{language === 'ta' ? 'பகிர்க' : 'Share'}</span>
          </button>

          <a
            href="https://dindigul.nic.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-xs font-semibold text-white border border-[#D4AF37]/50 transition-colors"
          >
            <span className="font-mono-tabular">dindigul.nic.in</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#F3D36B]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};
