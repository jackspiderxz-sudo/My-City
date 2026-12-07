import React from 'react';
import {Radio} from 'lucide-react';
import {LIVE_TICKER_ITEMS, type Language} from '../data/dindigulData';

interface LiveTickerProps {
  language: Language;
}

export const LiveTicker: React.FC<LiveTickerProps> = ({language}) => {
  const repeatedItems = [...LIVE_TICKER_ITEMS, ...LIVE_TICKER_ITEMS];

  return (
    <div
      aria-label={language === 'ta' ? 'நேரடி மாவட்ட அறிவிப்புகள்' : 'Live District Updates'}
      className="w-full bg-[#061526]/95 border-b border-[#D4AF37]/25 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-10 flex items-center gap-3 overflow-hidden">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F3D36B] whitespace-nowrap shrink-0 pr-3 border-r border-white/15">
          <Radio className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
          <span>{language === 'ta' ? 'நேரடி செய்திகள்' : 'UPDATES'}</span>
        </div>

        <div className="relative flex-1 overflow-hidden min-w-0">
          <div className="animate-govtech-marquee items-center gap-8">
            {repeatedItems.map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-xs text-slate-100 hover:text-[#F3D36B] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{language === 'ta' ? item.taText : item.enText}</span>
                <span className="text-[#D4AF37]/60" aria-hidden="true">
                  ◆
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
