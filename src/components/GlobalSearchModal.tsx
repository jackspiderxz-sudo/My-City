import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowUpRight,
  Mic,
  MicOff,
  PhoneCall,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_GOV_PORTAL_ITEMS,
  CITIZEN_SERVICES_GRID,
  CONTACTS_GRID_ITEMS,
  DISTRICT_DEPARTMENTS,
  DISTRICT_FEED_ITEMS,
  type Language,
  type SuperTabId,
} from '../data/superAppData';
import {DINDIGUL_100_TILES} from '../data/dindigulTownsTiles';
import {useVoiceSearch} from '../hooks/useVoiceSearch';
import type {DistrictDirectorySection} from './DistrictDirectoryModal';

interface GlobalSearchModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onNavigateTab: (tab: SuperTabId) => void;
  onOpenService: (serviceId: string) => void;
  onOpenTourism: (tourismId: string) => void;
  onOpenGovPortal: (portalId: string) => void;
  onOpenDirectorySection: (section: DistrictDirectorySection) => void;
}

interface SearchResultItem {
  id: string;
  taGroup: string;
  enGroup: string;
  taTitle: string;
  enTitle: string;
  taSub: string;
  enSub: string;
  href?: string;
  tel?: string;
  action?: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  language,
  onClose,
  onNavigateTab,
  onOpenService,
  onOpenTourism,
  onOpenGovPortal,
  onOpenDirectorySection,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const {isSupported, isListening, feedback, toggleListening} = useVoiceSearch(
    language,
    (transcript) => setQuery(transcript),
  );

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    const items: SearchResultItem[] = [];

    CITIZEN_SERVICES_GRID.forEach((s) => {
      items.push({
        id: `res-${s.id}`,
        taGroup: 'குடிமக்கள் சேவை',
        enGroup: 'Citizen Service',
        taTitle: s.taTitle,
        enTitle: s.enTitle,
        taSub: s.domain,
        enSub: s.domain,
        action: () => {
          onClose();
          onOpenService(s.id);
        },
      });
    });

    DISTRICT_FEED_ITEMS.forEach((f) => {
      items.push({
        id: `res-${f.id}`,
        taGroup: 'மாவட்ட அறிவிப்பு',
        enGroup: 'District Feed',
        taTitle: f.taTitle,
        enTitle: f.enTitle,
        taSub: `${f.taDept} · ${f.dateDisplay}`,
        enSub: `${f.enDept} · ${f.dateDisplay}`,
        href: f.url,
      });
    });

    DINDIGUL_100_TILES.forEach((t) => {
      items.push({
        id: `res-${t.id}`,
        taGroup: 'சுற்றுலா',
        enGroup: 'Tourism',
        taTitle: t.taLabel,
        enTitle: t.enLabel,
        taSub: 'சுற்றுலா & பண்பாட்டுப் பாரம்பரியம்',
        enSub: 'Tourism & Heritage',
        action: () => {
          onClose();
          onOpenTourism(t.id);
        },
      });
    });

    CONTACTS_GRID_ITEMS.forEach((c) => {
      items.push({
        id: `res-${c.id}`,
        taGroup: 'அவசர உதவி',
        enGroup: 'Emergency & Contact',
        taTitle: c.taLabel,
        enTitle: c.enLabel,
        taSub: c.taSub,
        enSub: c.enSub,
        tel: c.directTel,
        action: c.directTel
          ? undefined
          : () => {
              onClose();
              if (c.isDistrictDirectory) {
                onOpenDirectorySection('overview');
              } else {
                onNavigateTab('contacts');
              }
            },
      });
    });

    DISTRICT_DEPARTMENTS.forEach((d) => {
      items.push({
        id: `res-${d.id}`,
        taGroup: 'அரசுத் துறை',
        enGroup: 'Department',
        taTitle: d.taName,
        enTitle: d.enName,
        taSub: d.taFocus,
        enSub: d.enFocus,
        href: d.url,
      });
    });

    ALL_GOV_PORTAL_ITEMS.forEach((p) => {
      items.push({
        id: `res-${p.id}`,
        taGroup: p.tier === 'state' ? 'மாநில அரசு தளம்' : 'மத்திய அரசு தளம்',
        enGroup: p.tier === 'state' ? 'TN State Portal' : 'Central Govt Portal',
        taTitle: p.taTitle,
        enTitle: p.enTitle,
        taSub: p.domain,
        enSub: p.domain,
        action: () => {
          onClose();
          onOpenGovPortal(p.id);
        },
      });
    });

    if (!q) return items.slice(0, 8);

    return items
      .filter(
        (item) =>
          item.taTitle.toLowerCase().includes(q) ||
          item.enTitle.toLowerCase().includes(q) ||
          item.taSub.toLowerCase().includes(q) ||
          item.enSub.toLowerCase().includes(q) ||
          item.taGroup.toLowerCase().includes(q) ||
          item.enGroup.toLowerCase().includes(q),
      )
      .slice(0, 14);
  }, [
    query,
    onClose,
    onNavigateTab,
    onOpenService,
    onOpenTourism,
    onOpenGovPortal,
    onOpenDirectorySection,
  ]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#04101E]/80 backdrop-blur-xs p-3 sm:pt-14"
      role="dialog"
      aria-modal="true"
      aria-label={language === 'ta' ? 'அனைத்துச் சேவைத் தேடல்' : 'Universal District Search'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border-2 border-[#D4AF37] overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Voice & Text Search Input Header */}
        <div className="p-3.5 bg-[#0A2540] border-b border-[#D4AF37]/50 space-y-2">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isListening
                    ? language === 'ta'
                      ? 'குரல் கேட்கிறது (தமிழ்)...'
                      : 'Listening (English)...'
                    : language === 'ta'
                      ? 'பட்டா, வேலைவாய்ப்பு, கொடைக்கானல், 1077 எனத் தேடுக...'
                      : 'Search Patta, Jobs, Kodaikanal, 1077, Departments...'
                }
                className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl bg-white text-sm text-[#0A2540] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={language === 'ta' ? 'தேடலை அழி' : 'Clear search'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={toggleListening}
              aria-pressed={isListening}
              aria-label={
                language === 'ta'
                  ? 'தமிழ் குரல் தேடல்'
                  : 'English voice search'
              }
              title={
                isSupported
                  ? language === 'ta'
                    ? 'தமிழில் பேசித் தேடுக (ta-IN)'
                    : 'Speak to search (en-IN)'
                  : language === 'ta'
                    ? 'குரல் தேடல் ஆதரிக்கப்படவில்லை'
                    : 'Voice search unsupported'
              }
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border transition-all shrink-0 ${
                isListening
                  ? 'bg-[#6B1D2F] text-[#F3D36B] border-[#D4AF37] animate-pulse'
                  : 'bg-[#061526] text-[#F3D36B] border-[#D4AF37]/70 hover:bg-[#133863]'
              }`}
            >
              {isListening ? (
                <MicOff className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={language === 'ta' ? 'மூடு' : 'Close search'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {(isListening || feedback) && (
            <p
              role="status"
              aria-live="polite"
              className="text-[11px] font-medium text-[#F3D36B] px-1"
            >
              {isListening
                ? language === 'ta'
                  ? 'மைக்ரோஃபோன் செயலில் உள்ளது — தமிழில் பேசுங்கள் (ta-IN)...'
                  : 'Microphone active — speak now (en-IN)...'
                : feedback}
            </p>
          )}
        </div>

        {/* Search Results List */}
        <div className="overflow-y-auto divide-y divide-slate-200">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-600">
              {language === 'ta'
                ? 'தேடலுக்குப் பொருந்தும் முடிவுகள் இல்லை.'
                : 'No matching services, notices, or contacts found.'}
            </div>
          ) : (
            results.map((item) => {
              const content = (
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#6B1D2F]">
                      {language === 'ta' ? item.taGroup : item.enGroup}
                    </div>
                    <div className="text-sm font-bold text-[#0A2540] truncate">
                      {language === 'ta' ? item.taTitle : item.enTitle}
                    </div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">
                      {language === 'ta' ? item.taSub : item.enSub}
                    </div>
                  </div>
                  {item.tel ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0A2540] text-[#F3D36B] text-xs font-mono-tabular font-bold shrink-0">
                      <PhoneCall className="w-3.5 h-3.5" />
                      {item.tel}
                    </span>
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-[#0A2540] shrink-0" />
                  )}
                </div>
              );

              if (item.tel) {
                return (
                  <a
                    key={item.id}
                    href={`tel:${item.tel}`}
                    className="block px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    {content}
                  </a>
                );
              }

              if (item.href) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors"
                >
                  {content}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
