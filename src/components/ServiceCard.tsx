import React from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Building2,
  FileText,
  Landmark,
  Megaphone,
  Mountain,
  Newspaper,
  Phone,
} from 'lucide-react';
import type {Language, PortalServiceItem} from '../data/dindigulData';

interface ServiceCardProps {
  service: PortalServiceItem;
  language: Language;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

const ICON_MAP = {
  briefcase: Briefcase,
  megaphone: Megaphone,
  landmark: Landmark,
  'file-text': FileText,
  mountain: Mountain,
  phone: Phone,
  building: Building2,
  newspaper: Newspaper,
};

const CATEGORY_LABELS: Record<
  PortalServiceItem['category'],
  {ta: string; en: string}
> = {
  notices: {ta: 'அறிவிப்பு', en: 'Notices'},
  citizen: {ta: 'குடிமக்கள் சேவை', en: 'Citizen Service'},
  admin: {ta: 'நிர்வாகம்', en: 'Administration'},
  tourism: {ta: 'சுற்றுலா', en: 'Tourism'},
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  language,
  isBookmarked,
  onToggleBookmark,
}) => {
  const Icon = ICON_MAP[service.iconName];
  const catLabel = CATEGORY_LABELS[service.category];

  return (
    <article className="group relative glass-card rounded-2xl hover:border-[#D4AF37]/80 hover:-translate-y-0.5 transition-all duration-150 flex flex-col justify-between p-5">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#0A2540] text-[#F3D36B] group-hover:bg-[#6B1D2F] group-hover:text-white border border-[#D4AF37]/40 flex items-center justify-center transition-colors duration-150 shrink-0 shadow-xs">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(service.id)}
            aria-label={
              isBookmarked
                ? language === 'ta'
                  ? 'சேமிப்பிலிருந்து நீக்கு'
                  : 'Remove bookmark'
                : language === 'ta'
                  ? 'விரைவு அணுகலில் சேமி'
                  : 'Bookmark service'
            }
            aria-pressed={isBookmarked}
            className={`min-h-[44px] min-w-[44px] -mt-1.5 -mr-1.5 flex items-center justify-center rounded-xl transition-colors ${
              isBookmarked
                ? 'text-[#6B1D2F] bg-[#6B1D2F]/10'
                : 'text-slate-400 hover:text-[#0A2540] hover:bg-slate-200/60'
            }`}
          >
            <Bookmark
              className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <h3 className="font-display text-[15px] font-bold text-[#0A2540] leading-snug">
          {language === 'ta' ? service.taTitle : service.enTitle}
        </h3>
        <p className="text-xs font-medium text-[#6B1D2F] mt-1">
          {language === 'ta' ? service.taSubtitle : service.enSubtitle}
        </p>
        <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-2">
          {language === 'ta' ? service.taDetail : service.enDetail}
        </p>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-slate-500 truncate">
          {language === 'ta' ? catLabel.ta : catLabel.en}
          <span aria-hidden="true"> · </span>
          <span className="font-mono-tabular">dindigul.nic.in</span>
        </span>

        <a
          href={service.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-lg bg-[#0A2540]/8 hover:bg-[#0A2540] text-xs font-semibold text-[#0A2540] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2540]"
        >
          <span>{language === 'ta' ? 'திறக்கவும்' : 'Launch'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};
