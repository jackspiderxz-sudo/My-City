import React from 'react';
import {ArrowUpRight, Award, MapPin, PhoneCall, UserCheck} from 'lucide-react';
import {
  BENTO_STATS,
  COLLECTOR_PROFILE,
  type Language,
} from '../data/dindigulData';

interface DistrictCommandCenterProps {
  language: Language;
}

export const DistrictCommandCenter: React.FC<DistrictCommandCenterProps> = ({
  language,
}) => {
  return (
    <section
      aria-labelledby="command-center-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch"
    >
      {/* Executive Collector Card */}
      <div className="lg:col-span-5 glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-[#D4AF37]/45">
        <div>
          <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-200/80">
            <span className="text-[11.5px] font-bold tracking-wide text-[#6B1D2F]">
              {language === 'ta'
                ? 'மாவட்ட நிர்வாகத் தலைமை'
                : 'DISTRICT EXECUTIVE LEADERSHIP'}
            </span>
            <span className="font-mono-tabular text-[11px] font-semibold text-slate-500">
              TN-57 · IAS
            </span>
          </div>

          <div className="mt-4 flex items-start gap-4">
            {/* Executive Crest Avatar */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#0A2540] to-[#133863] border-2 border-[#D4AF37] flex flex-col items-center justify-center text-[#F3D36B] shrink-0 shadow-sm">
              <Award className="w-6 h-6" aria-hidden="true" />
              <span className="font-mono-tabular text-[9.5px] font-bold tracking-wider mt-0.5 text-white">
                IAS
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <h2
                id="command-center-heading"
                className="font-display text-base sm:text-lg font-bold text-[#0A2540] leading-snug"
              >
                {language === 'ta'
                  ? COLLECTOR_PROFILE.taName
                  : COLLECTOR_PROFILE.enName}
              </h2>
              <p className="text-xs sm:text-[13px] font-semibold text-[#6B1D2F] mt-0.5">
                {language === 'ta'
                  ? COLLECTOR_PROFILE.taRole
                  : COLLECTOR_PROFILE.enRole}
              </p>
              <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-600 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-[#0A2540] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {language === 'ta'
                    ? COLLECTOR_PROFILE.taOffice
                    : COLLECTOR_PROFILE.enOffice}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200/80 grid grid-cols-2 gap-2.5">
          <a
            href={COLLECTOR_PROFILE.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs font-semibold border border-[#D4AF37]/50 transition-colors whitespace-nowrap"
          >
            <UserCheck className="w-3.5 h-3.5 text-[#F3D36B] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {language === 'ta' ? 'அதிகாரப்பூர்வ சுயவிவரம்' : 'Official Profile'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={COLLECTOR_PROFILE.contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] text-white text-xs font-semibold border border-[#D4AF37]/40 transition-colors whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#F3D36B] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {language === 'ta' ? 'ஆட்சியரக தொடர்பு' : 'Collectorate Contact'}
            </span>
          </a>
        </div>
      </div>

      {/* 4-Tile Bento Stats Grid */}
      <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
        {BENTO_STATS.map((stat) => (
          <div
            key={stat.id}
            className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#D4AF37]/70 transition-colors"
          >
            <div className="text-[11.5px] sm:text-xs font-semibold text-slate-500">
              {language === 'ta' ? stat.taLabel : stat.enLabel}
            </div>
            <div className="my-2 font-mono-tabular text-2xl sm:text-3xl font-bold text-[#0A2540] tracking-tight">
              {language === 'ta' ? stat.taValue : stat.enValue}
            </div>
            <div className="text-[11px] sm:text-xs font-medium text-[#6B1D2F]">
              {language === 'ta' ? stat.taSub : stat.enSub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
