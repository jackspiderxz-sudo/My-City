import React from 'react';
import {
  ArrowUpRight,
  Check,
  Info,
  MessageCircle,
  Share2,
  ShieldCheck,
  WifiOff,
  X,
} from 'lucide-react';
import type {Language} from '../data/dindigulData';
import {getWhatsAppShareUrl} from '../utils/shareApp';
import {DemoQRCode} from './DemoQRCode';

interface AboutInitiativeModalProps {
  isOpen: boolean;
  language: Language;
  shareFeedback: string | null;
  onShare: () => void;
  onClose: () => void;
}

export const AboutInitiativeModal: React.FC<AboutInitiativeModalProps> = ({
  isOpen,
  language,
  shareFeedback,
  onShare,
  onClose,
}) => {
  if (!isOpen) return null;

  const whatsappUrl = getWhatsAppShareUrl(language);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061526]/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-initiative-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl max-h-[90vh] flex flex-col bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-[#D4AF37]/60 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center bg-[#0A2540]">
          <div className="w-10 h-1.5 rounded-full bg-white/30" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#0A2540] text-white border-b-2 border-[#D4AF37] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#061526] border border-[#D4AF37]/70 flex items-center justify-center text-[#F3D36B] shrink-0">
              <Info className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="about-initiative-title"
                className="font-display text-base sm:text-lg font-bold truncate"
              >
                {language === 'ta' ? 'முயற்சி பற்றி & QR செயல்விளக்கம்' : 'About Initiative & Live Demo QR'}
              </h2>
              <p className="text-[11px] text-[#F3D36B] truncate">
                JK RD INNOVATIONS · JK Labs TN-57, Dindigul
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

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Pro-Bono Attribution */}
          <div className="rounded-xl bg-[#0A2540]/[0.04] border border-[#D4AF37]/55 p-4">
            <p className="text-sm font-semibold text-[#0A2540] leading-relaxed">
              {language === 'ta'
                ? 'பொதுமக்கள் நலனுக்கான இலவச டிஜிட்டல் குடிமக்கள் முயற்சி — கருத்தாக்கம் மற்றும் உருவாக்கம்: JK RD INNOVATIONS (JK Labs TN-57), திண்டுக்கல் | தரவு ஆதாரம்: dindigul.nic.in'
                : 'Pro-Bono Digital Citizen Initiative conceptualized & developed by JK RD INNOVATIONS (JK Labs TN-57), Dindigul | Data Source: dindigul.nic.in'}
            </p>
          </div>

          {/* Executive Demo QR Code for Officials */}
          <DemoQRCode language={language} />

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0A2540]">
                <ShieldCheck
                  className="w-4 h-4 text-[#6B1D2F] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {language === 'ta'
                    ? 'OTP / உள்நுழைவு தேவையில்லை'
                    : 'Zero Login / OTP Walls'}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {language === 'ta'
                  ? 'பொதுமக்கள் மற்றும் அலுவலர்கள் உடனடியாக அரசுப் பிரிவுகளை அணுக வடிவமைக்கப்பட்டுள்ளது.'
                  : 'Engineered for instant citizen and officer access directly to verified NIC portals.'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0A2540]">
                <WifiOff
                  className="w-4 h-4 text-[#6B1D2F] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {language === 'ta'
                    ? '100% ஆஃப்லைன் மாவட்ட வழிகாட்டி'
                    : '100% Offline Directory Ready'}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {language === 'ta'
                  ? '3 கோட்டங்கள், 10 வட்டங்கள், 14 ஒன்றியங்கள் மற்றும் அவசர எண்கள் இணையமின்றி இயங்கும்.'
                  : 'All 3 divisions, 10 taluks, 14 blocks, and emergency helplines stay cached offline.'}
              </p>
            </div>
          </div>

          {/* Share & WhatsApp Actions */}
          <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={onShare}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/60 transition-colors"
            >
              {shareFeedback ? (
                <Check
                  className="w-4 h-4 text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <Share2
                  className="w-4 h-4 text-[#F3D36B] shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>
                {shareFeedback ||
                  (language === 'ta' ? 'ஆப்-ஐ பகிர்க' : 'Share App')}
              </span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/45 transition-colors"
            >
              <MessageCircle
                className="w-4 h-4 text-[#F3D36B] shrink-0"
                aria-hidden="true"
              />
              <span>
                {language === 'ta' ? 'WhatsApp பகிர்வு' : 'Share on WhatsApp'}
              </span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <a
            href="https://dindigul.nic.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A2540] hover:underline"
          >
            <span>dindigul.nic.in</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-[#0A2540] text-xs font-semibold transition-colors"
          >
            {language === 'ta' ? 'மூடு' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
