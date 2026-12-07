import React, {useMemo, useState} from 'react';
import {
  ArrowUpRight,
  BookOpenCheck,
  FileCheck2,
  Map as MapIcon,
  MessageSquareText,
  Scale,
  Ticket,
  Vote,
} from 'lucide-react';
import {
  CITIZEN_HUB_SERVICES,
  PORTAL_SERVICES,
  type CitizenHubCategory,
  type CitizenHubService,
  type Language,
} from '../data/dindigulData';
import {ApplicationGuideModal} from './ApplicationGuideModal';
import {ServiceCard} from './ServiceCard';
import {TourismSpotlight} from './TourismSpotlight';

interface ServicesViewProps {
  language: Language;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

const HUB_TABS: {id: CitizenHubCategory; ta: string; en: string}[] = [
  {id: 'all', ta: 'அனைத்து சேவைகள்', en: 'All Services'},
  {
    id: 'certificates',
    ta: 'சான்றிதழ்கள் & நிலம்',
    en: 'Certificates & Land',
  },
  {id: 'rights', ta: 'பொதுமக்கள் உரிமை', en: 'Civic Rights & Voter'},
  {id: 'tourism', ta: 'சூழல் சுற்றுலா', en: 'Eco-Tourism'},
];

const HUB_ICON_MAP: Record<
  CitizenHubService['iconName'],
  React.ComponentType<{className?: string}>
> = {
  'file-check': FileCheck2,
  map: MapIcon,
  'message-square': MessageSquareText,
  scale: Scale,
  vote: Vote,
  ticket: Ticket,
};

const GUIDE_MAP: Record<string, string> = {
  'patta-chitta': 'patta-chitta',
  'esevai-certificates': 'esevai-certificates',
  'cm-helpline': 'cm-grievance',
};

export const ServicesView: React.FC<ServicesViewProps> = ({
  language,
  bookmarks,
  onToggleBookmark,
}) => {
  const [hubCategory, setHubCategory] = useState<CitizenHubCategory>('all');
  const [guideOpen, setGuideOpen] = useState(false);
  const [selectedGuideId, setSelectedGuideId] = useState<string>('patta-chitta');

  const filteredHub = useMemo(() => {
    if (hubCategory === 'all') return CITIZEN_HUB_SERVICES;
    return CITIZEN_HUB_SERVICES.filter((item) => item.category === hubCategory);
  }, [hubCategory]);

  const citizenAdminServices = PORTAL_SERVICES.filter(
    (s) => s.category !== 'notices',
  );

  const openGuide = (guideId: string) => {
    setSelectedGuideId(guideId);
    setGuideOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner + Quick Guide Drawer Launcher */}
      <div className="glass-card rounded-2xl p-5 sm:p-7 border border-[#D4AF37]/50 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="text-xs font-semibold text-[#6B1D2F]">
            {language === 'ta'
              ? 'குடிமக்கள் சேவை மையம் · தமிழ்நாடு அரசு இணையதளங்கள்'
              : 'CITIZEN SERVICES HUB · TAMIL NADU E-GOVERNANCE'}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2540] mt-1.5 text-balance">
            {language === 'ta'
              ? 'இ-சேவை, பட்டா / சிட்டா, RTI, வாக்காளர் & சுற்றுலா முன்பதிவு'
              : 'e-Sevai, Patta / Chitta, RTI, Voter & Eco-Booking Hub'}
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            {language === 'ta'
              ? 'சான்றிதழ்கள், நில ஆவணங்கள், முதல்வரின் முகவரி குறைதீர்ப்பு, RTI ஆன்லைன், வாக்காளர் சேவைகள் மற்றும் கொடைக்கானல் சூழல் சுற்றுலா டிக்கெட் முன்பதிவுக்கான நேரடி அரசு இணைப்புகள்.'
              : 'Categorized quick-access portals for e-Sevai certificates, Patta/Chitta land records, CM Helpline, RTI Online, Voter Services, and Kodaikanal Eco-Tourism passes.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => openGuide('patta-chitta')}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] active:scale-[0.99] text-white text-xs sm:text-sm font-bold border-2 border-[#D4AF37] shadow-sm transition-all whitespace-nowrap shrink-0"
        >
          <BookOpenCheck
            className="w-4 h-4 text-[#F3D36B] shrink-0"
            aria-hidden="true"
          />
          <span>
            {language === 'ta'
              ? 'தேவையான ஆவணங்கள் & வழிகாட்டி'
              : 'Required Documents & Steps'}
          </span>
        </button>
      </div>

      {/* Categorized 6 Quick-Access Citizen Hub Cards */}
      <section aria-labelledby="citizen-hub-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2
            id="citizen-hub-heading"
            className="font-display text-lg sm:text-xl font-bold text-white"
          >
            {language === 'ta'
              ? 'விரைவு அணுகல் குடிமக்கள் சேவைகள்'
              : 'Categorized Citizen Services'}
          </h2>

          <button
            type="button"
            onClick={() => openGuide('panchayat-recruitment')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3D36B] hover:text-white whitespace-nowrap self-start sm:self-auto"
          >
            <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {language === 'ta'
                ? 'வேலைவாய்ப்பு ஆவண வழிகாட்டி →'
                : 'Recruitment Document Guide →'}
            </span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {HUB_TABS.map((tab) => {
            const active = hubCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHubCategory(tab.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-[#D4AF37] text-[#0A2540] shadow-sm'
                    : 'bg-white/10 text-slate-100 border border-white/15 hover:bg-white/20'
                }`}
              >
                {language === 'ta' ? tab.ta : tab.en}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHub.map((item) => {
            const Icon = HUB_ICON_MAP[item.iconName];
            const mappedGuideId = GUIDE_MAP[item.id];
            return (
              <article
                key={item.id}
                className="group glass-card rounded-2xl p-5 flex flex-col justify-between border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#0A2540] text-[#F3D36B] group-hover:bg-[#6B1D2F] group-hover:text-white border border-[#D4AF37]/45 flex items-center justify-center transition-colors shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-[15px] font-bold text-[#0A2540] leading-snug">
                        {language === 'ta' ? item.taTitle : item.enTitle}
                      </h3>
                      <div className="text-[11.5px] font-medium text-[#6B1D2F] truncate mt-0.5">
                        {language === 'ta' ? item.taSubtitle : item.enSubtitle}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {language === 'ta' ? item.taDesc : item.enDesc}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  {mappedGuideId ? (
                    <button
                      type="button"
                      onClick={() => openGuide(mappedGuideId)}
                      className="inline-flex items-center gap-1 min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#6B1D2F]/10 hover:bg-[#6B1D2F] text-[#6B1D2F] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <BookOpenCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{language === 'ta' ? 'ஆவணங்கள்' : 'Docs Guide'}</span>
                    </button>
                  ) : (
                    <span className="font-mono-tabular text-[11px] text-slate-500 truncate">
                      {item.domain}
                    </span>
                  )}

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-lg bg-[#0A2540] hover:bg-[#133863] text-white text-xs font-semibold border border-[#D4AF37]/50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {language === 'ta' ? 'திறக்கவும்' : 'Open Portal'}
                    </span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#F3D36B]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* District Services & Administration Cards */}
      <section aria-labelledby="district-services-heading" className="space-y-4">
        <h2
          id="district-services-heading"
          className="font-display text-lg font-bold text-white"
        >
          {language === 'ta'
            ? 'திண்டுக்கல் மாவட்டத் துறைகள் & நேரடிப் பிரிவுகள்'
            : 'District Departments & Direct NIC Sections'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {citizenAdminServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              language={language}
              isBookmarked={bookmarks.includes(service.id)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* Tourism Spotlight */}
      <TourismSpotlight language={language} />

      {/* Interactive Citizen Application Guide Drawer */}
      <ApplicationGuideModal
        isOpen={guideOpen}
        initialGuideId={selectedGuideId}
        language={language}
        onClose={() => setGuideOpen(false)}
      />
    </div>
  );
};
