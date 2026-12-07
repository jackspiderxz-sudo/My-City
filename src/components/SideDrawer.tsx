import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  Contrast,
  Globe,
  Globe2,
  Home,
  Landmark,
  LayoutGrid,
  Map as MapIcon,
  Mountain,
  Navigation,
  PhoneCall,
  QrCode,
  RotateCcw,
  Scale,
  Search,
  Share2,
  Sun,
  Waves,
  X,
} from 'lucide-react';
import {
  TAB_META,
  type Language,
  type SuperTabId,
} from '../data/superAppData';
import {
  CONTINENT_LANGUAGE_GROUPS,
  DEFAULT_PRIMARY_LANGUAGES,
  findWorldLanguage,
  type ContinentLanguageGroup,
} from '../data/worldLanguages';
import type {FontScale} from './AccessibilityMenu';
import {TnEmblem} from './TnEmblem';

interface SideDrawerProps {
  isOpen: boolean;
  language: Language;
  globalLanguageId: string;
  activeTab: SuperTabId;
  fontScale: FontScale;
  highContrast: boolean;
  onClose: () => void;
  onSelectTab: (tab: SuperTabId) => void;
  onSelectGlobalLanguage: (langId: string) => void;
  onChangeFontScale: (scale: FontScale) => void;
  onToggleHighContrast: () => void;
  onResetAccessibility: () => void;
  onOpenQRModal: () => void;
  onOpenHandbooks: () => void;
  onShareApp: () => void;
}

const DRAWER_TABS: {id: SuperTabId; icon: React.ComponentType<{className?: string}>}[] = [
  {id: 'home', icon: Home},
  {id: 'services', icon: LayoutGrid},
  {id: 'tourism', icon: Mountain},
  {id: 'contacts', icon: PhoneCall},
  {id: 'govportal', icon: Landmark},
];

const CONTINENT_ICONS: Record<
  ContinentLanguageGroup['id'],
  React.ComponentType<{className?: string}>
> = {
  asia: Globe2,
  europe: Compass,
  'north-america': MapIcon,
  'south-america': Navigation,
  africa: Sun,
  oceania: Waves,
};

const EXTERNAL_GOVT_LINKS = [
  {
    ta: 'தமிழ்நாடு அரசு (tn.gov.in)',
    en: 'Tamil Nadu Govt (tn.gov.in)',
    url: 'https://www.tn.gov.in/',
  },
  {
    ta: 'தமிழ்நாடு மாவட்ட இணையதளங்கள்',
    en: 'District Portals of Tamil Nadu',
    url: 'https://www.tn.gov.in/district_view',
  },
  {
    ta: 'இந்திய தேசிய இணையதளம் (india.gov.in)',
    en: 'National Portal of India (india.gov.in)',
    url: 'https://www.india.gov.in/',
  },
  {
    ta: 'தேசிய தகவலியல் மையம் (NIC)',
    en: 'National Informatics Centre (NIC)',
    url: 'https://www.nic.in/',
  },
  {
    ta: 'டிஜிட்டல் இந்தியா (Digital India)',
    en: 'Digital India',
    url: 'https://www.digitalindia.gov.in/',
  },
];

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  language,
  globalLanguageId,
  activeTab,
  fontScale,
  highContrast,
  onClose,
  onSelectTab,
  onSelectGlobalLanguage,
  onChangeFontScale,
  onToggleHighContrast,
  onResetAccessibility,
  onOpenQRModal,
  onOpenHandbooks,
  onShareApp,
}) => {
  const [langQuery, setLangQuery] = useState('');
  const [expandedContinents, setExpandedContinents] = useState<Record<string, boolean>>({});

  const activeWorldLang = useMemo(
    () => findWorldLanguage(globalLanguageId),
    [globalLanguageId],
  );

  // Auto-expand the continent holding the currently active language when opened
  useEffect(() => {
    if (!isOpen) return;
    const ownerGroup = CONTINENT_LANGUAGE_GROUPS.find((group) =>
      group.languages.some((item) => item.id === globalLanguageId),
    );
    if (ownerGroup) {
      setExpandedContinents((prev) => ({...prev, [ownerGroup.id]: true}));
    }
  }, [isOpen, globalLanguageId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const normalizedQuery = langQuery.trim().toLowerCase();

  const filteredContinents = useMemo(() => {
    if (!normalizedQuery) return CONTINENT_LANGUAGE_GROUPS;
    return CONTINENT_LANGUAGE_GROUPS.map((group) => {
      const groupHeaderMatches =
        group.enName.toLowerCase().includes(normalizedQuery) ||
        group.taName.toLowerCase().includes(normalizedQuery);
      if (groupHeaderMatches) return group;

      const matchingLangs = group.languages.filter((lang) => {
        const haystack = `${lang.nativeName} ${lang.enName} ${lang.id} ${lang.keywords ?? ''}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      });
      return {...group, languages: matchingLangs};
    }).filter((group) => group.languages.length > 0);
  }, [normalizedQuery]);

  const toggleContinent = (continentId: string) => {
    setExpandedContinents((prev) => ({
      ...prev,
      [continentId]: !prev[continentId],
    }));
  };

  const handlePickLanguage = (langId: string) => {
    onSelectGlobalLanguage(langId);
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#04101E]/70 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Left Sliding Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={language === 'ta' ? 'திண்டுக்கல் வழிசெலுத்தல் பட்டியல்' : 'Dindigul Navigation Drawer'}
        className={`relative w-[86vw] max-w-[330px] h-full bg-[#0A2540] text-white border-r-2 border-[#D4AF37] shadow-2xl flex flex-col transition-transform duration-250 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="px-4 py-4 bg-[#061526] border-b border-[#D4AF37]/40 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#0A2540] border border-[#D4AF37]/80 flex items-center justify-center shrink-0">
              <TnEmblem size={24} />
            </div>
            <div className="min-w-0">
              <div className="font-display text-sm font-bold text-white truncate">
                {language === 'ta' ? 'திண்டுக்கல் மாவட்டம்' : 'Dindigul District'}
              </div>
              <div className="text-[11px] text-[#F3D36B] truncate">
                {language === 'ta' ? 'அதிகாரப்பூர்வ குடிமக்கள் செயலி' : 'Citizen Super-App · TN-57'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'ta' ? 'பட்டியல் மூடு' : 'Close menu'}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Drawer Content */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-5">
          {/* Section 1: 5 Main App Tabs */}
          <div>
            <p className="px-2 text-[11px] font-semibold text-[#F3D36B] mb-2">
              {language === 'ta' ? 'முதன்மை பிரிவுகள்' : 'App Modules'}
            </p>
            <div className="space-y-1">
              {DRAWER_TABS.map(({id, icon: Icon}) => {
                const meta = TAB_META[id];
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onSelectTab(id);
                      onClose();
                    }}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center gap-3 text-left transition-colors ${
                      isActive
                        ? 'bg-[#D4AF37] text-[#0A2540] font-bold'
                        : 'text-slate-100 hover:bg-white/10 font-medium'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm leading-tight truncate">
                        {language === 'ta' ? meta.taLabel : meta.enLabel}
                      </div>
                      <div
                        className={`text-[10.5px] leading-tight truncate ${
                          isActive ? 'text-[#0A2540]/80' : 'text-slate-400'
                        }`}
                      >
                        {language === 'ta' ? meta.taSubtitle : meta.enSubtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Quick Tools & Handbooks */}
          <div className="pt-3 border-t border-white/10">
            <p className="px-2 text-[11px] font-semibold text-[#F3D36B] mb-2">
              {language === 'ta' ? 'ஆவணங்கள் & விரைவுச் சேவை' : 'Documents & Quick Tools'}
            </p>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenHandbooks();
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center gap-3 text-left text-sm text-slate-100 hover:bg-white/10 transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#F3D36B] shrink-0" />
                <span className="truncate">
                  {language === 'ta'
                    ? 'மாவட்ட புள்ளிவிவரக் கையேடுகள் (2018–2022)'
                    : 'Statistical Handbooks (2018–2022)'}
                </span>
              </button>

              <a
                href="https://rtionline.tn.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-sm text-slate-100 hover:bg-white/10 transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Scale className="w-4 h-4 text-[#F3D36B] shrink-0" />
                  <span className="truncate">
                    {language === 'ta' ? 'RTI Online (தகவல் உரிமை)' : 'RTI Online Tamil Nadu'}
                  </span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenQRModal();
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center gap-3 text-left text-sm text-slate-100 hover:bg-white/10 transition-colors"
              >
                <QrCode className="w-4 h-4 text-[#F3D36B] shrink-0" />
                <span className="truncate">
                  {language === 'ta'
                    ? 'அதிகாரிகள் நேரடி QR குறியீடு'
                    : 'Executive Live Demo QR Code'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShareApp();
                }}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl flex items-center gap-3 text-left text-sm text-slate-100 hover:bg-white/10 transition-colors"
              >
                <Share2 className="w-4 h-4 text-[#F3D36B] shrink-0" />
                <span className="truncate">
                  {language === 'ta' ? 'ஆப்-ஐப் பகிர்க' : 'Share Dindigul App'}
                </span>
              </button>
            </div>
          </div>

          {/* Section 3: Sugamya Accessibility Controls */}
          <div className="pt-3 border-t border-white/10">
            <p className="px-2 text-[11px] font-semibold text-[#F3D36B] mb-2">
              {language === 'ta'
                ? 'சுகம்ய அணுகல்தன்மை (Sugamya)'
                : 'Sugamya Accessibility'}
            </p>
            <div className="rounded-xl bg-[#061526] border border-[#D4AF37]/35 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-300">
                  {language === 'ta' ? 'எழுத்து அளவு' : 'Text Size'}
                </span>
                <div className="inline-flex items-center gap-1" data-no-translate="true">
                  {(
                    [
                      {id: 'sm', label: 'A-'},
                      {id: 'md', label: 'A'},
                      {id: 'lg', label: 'A+'},
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeFontScale(item.id)}
                      aria-pressed={fontScale === item.id}
                      className={`min-h-[34px] min-w-[36px] px-2 rounded-lg text-xs font-bold transition-colors ${
                        fontScale === item.id
                          ? 'bg-[#D4AF37] text-[#0A2540]'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleHighContrast}
                  aria-pressed={highContrast}
                  className={`flex-1 min-h-[38px] px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors ${
                    highContrast
                      ? 'bg-[#FFD700] text-black border-[#FFD700]'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                  }`}
                >
                  <Contrast className="w-3.5 h-3.5" />
                  <span>
                    {language === 'ta' ? 'அதிக மாறுபாடு' : 'High Contrast'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onResetAccessibility}
                  aria-label={language === 'ta' ? 'மீட்டமை' : 'Reset accessibility'}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-slate-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Section 4: Global Language Selector (3 Pinned Defaults + Search + 6 Continents) */}
          <div className="pt-3 border-t border-white/10" data-no-translate="true">
            <div className="px-2 mb-2 flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F3D36B]">
                <Globe className="w-3.5 h-3.5 text-[#F5D061] shrink-0" aria-hidden="true" />
                <span>Language / மொழி தேர்வு</span>
              </p>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/45 text-[#F5E6C4] truncate max-w-[110px]">
                {activeWorldLang.nativeName}
              </span>
            </div>

            <div className="rounded-xl bg-[rgba(6,21,38,0.78)] border border-[rgba(212,175,55,0.38)] p-2.5 space-y-2.5">
              {/* 3 Default Primary Languages Pinned at Top */}
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Default Primary Languages">
                {DEFAULT_PRIMARY_LANGUAGES.map((lang) => {
                  const isSelected = globalLanguageId === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => handlePickLanguage(lang.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[46px] px-1.5 py-1.5 rounded-xl border flex flex-col items-center justify-center text-center transition-all active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D4AF37] ${
                        isSelected
                          ? 'bg-[#D4AF37] text-[#0A2540] border-[#F5D061] shadow-sm font-bold'
                          : 'bg-[rgba(7,24,43,0.55)] hover:bg-[rgba(7,24,43,0.85)] text-[#F5F0DC] border-[rgba(212,175,55,0.35)] font-semibold'
                      }`}
                    >
                      <span className="text-xs leading-tight truncate max-w-full">
                        {lang.nativeName}
                      </span>
                      <span
                        className={`text-[9.5px] leading-tight mt-0.5 truncate max-w-full ${
                          isSelected ? 'text-[#0A2540]/80 font-semibold' : 'text-[#EAE2C6]/75'
                        }`}
                      >
                        {lang.enName}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Clean Search Filter Box */}
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-[#F5D061]/80 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={langQuery}
                  onChange={(e) => setLangQuery(e.target.value)}
                  placeholder="Search language / மொழியைத் தேடுக..."
                  aria-label="Search world languages"
                  className="w-full min-h-[36px] pl-8 pr-8 py-1.5 rounded-lg bg-[#04101E]/80 border border-[rgba(212,175,55,0.32)] focus:border-[#F5D061] focus:outline-none text-xs text-[#F5F0DC] placeholder:text-slate-400"
                />
                {langQuery && (
                  <button
                    type="button"
                    onClick={() => setLangQuery('')}
                    aria-label="Clear language search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-300 hover:text-white hover:bg-white/10"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* 6 Continent-by-Continent Accordions (10M+ Speaker World Languages) */}
              <div className="space-y-1.5">
                {filteredContinents.length === 0 ? (
                  <div className="px-2.5 py-3 text-center text-[11px] text-slate-300 rounded-lg bg-[#04101E]/45 border border-white/10">
                    No matching language found / மொழி கிடைக்கவில்லை
                  </div>
                ) : (
                  filteredContinents.map((group) => {
                    const ContinentIcon = CONTINENT_ICONS[group.id];
                    const isExpanded = Boolean(normalizedQuery) || Boolean(expandedContinents[group.id]);
                    const hasActiveChild = group.languages.some(
                      (item) => item.id === globalLanguageId,
                    );

                    return (
                      <div
                        key={group.id}
                        className={`rounded-xl border transition-colors overflow-hidden ${
                          hasActiveChild
                            ? 'bg-[rgba(7,24,43,0.75)] border-[rgba(212,175,55,0.58)]'
                            : 'bg-[rgba(7,24,43,0.42)] border-[rgba(212,175,55,0.24)]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleContinent(group.id)}
                          aria-expanded={isExpanded}
                          className="w-full min-h-[40px] px-2.5 py-2 flex items-center justify-between gap-2 text-left hover:bg-white/5 transition-colors"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <ContinentIcon
                              className="w-3.5 h-3.5 text-[#F5D061] shrink-0"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <div className="text-[11.5px] font-bold text-[#F5F0DC] leading-tight truncate">
                                {group.enName}
                              </div>
                              <div className="text-[10px] font-medium text-[#EAE2C6]/75 leading-tight truncate">
                                {group.taName}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-[10px] font-semibold font-mono-tabular px-1.5 py-0.5 rounded-md bg-[#04101E]/75 border border-[rgba(212,175,55,0.3)] text-[#F5D061]">
                              {group.languages.length}
                            </span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 text-[#F5D061]/85 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                        </button>

                        {isExpanded && (
                          <div className="px-1.5 pb-1.5 pt-1 border-t border-[rgba(212,175,55,0.18)] max-h-[195px] overflow-y-auto space-y-1">
                            {group.languages.map((lang) => {
                              const isSelected = globalLanguageId === lang.id;
                              return (
                                <button
                                  key={lang.id}
                                  type="button"
                                  onClick={() => handlePickLanguage(lang.id)}
                                  aria-pressed={isSelected}
                                  className={`w-full min-h-[36px] px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-left transition-all ${
                                    isSelected
                                      ? 'bg-[#D4AF37] text-[#0A2540] font-bold'
                                      : 'text-slate-100 hover:bg-white/10'
                                  }`}
                                >
                                  <div className="min-w-0 flex-1">
                                    <span className="text-xs leading-tight block truncate">
                                      {lang.nativeName}
                                    </span>
                                    <span
                                      className={`text-[10px] leading-tight block truncate ${
                                        isSelected
                                          ? 'text-[#0A2540]/80 font-semibold'
                                          : 'text-[#EAE2C6]/70'
                                      }`}
                                    >
                                      {lang.enName}
                                    </span>
                                  </div>
                                  {isSelected && (
                                    <Check className="w-3.5 h-3.5 text-[#0A2540] shrink-0" aria-hidden="true" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Section 5: Official State & National Portals */}
          <div className="pt-3 border-t border-white/10">
            <p className="px-2 text-[11px] font-semibold text-[#F3D36B] mb-2">
              {language === 'ta' ? 'மாநில & மத்திய அரசுத் தளங்கள்' : 'State & National Portals'}
            </p>
            <div className="space-y-1">
              {EXTERNAL_GOVT_LINKS.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-xs font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <span className="truncate">
                    {language === 'ta' ? link.ta : link.en}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F3D36B] shrink-0" />
                </a>
              ))}
            </div>
          </div>

          {/* Section 6: Scrollable Executive Partner Card & Click-to-Call Pill (Very End of Menu) */}
          <div
            data-no-translate="true"
            className="pt-4 pb-safe border-t border-white/10 space-y-2.5"
          >
            <a
              href="https://www.jkrdinnovations.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full flex items-center justify-between gap-2 rounded-[12px] px-[14px] py-[10px] bg-[rgba(7,24,43,0.45)] hover:bg-[rgba(7,24,43,0.72)] active:scale-[0.98] border border-[rgba(212,175,55,0.45)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <div className="flex flex-col text-left min-w-0">
                <span className="font-display text-xs font-bold uppercase tracking-wider text-[#F5D061] truncate">
                  JK LABS TN 57
                </span>
                <span className="text-[11px] font-medium text-[#EAE2C6] opacity-85 mt-0.5 tracking-wide truncate">
                  (JK RD INNOVATIONS)
                </span>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#F5D061]/85 group-hover:text-[#F5D061] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href="tel:+919600664452"
              aria-label={
                language === 'ta'
                  ? 'அழைக்கவும் +91 9600664452'
                  : 'Call +91 9600664452'
              }
              className="w-full inline-flex items-center justify-center gap-2 rounded-[10px] px-[12px] py-[8px] bg-[rgba(7,24,43,0.45)] hover:bg-[rgba(7,24,43,0.72)] active:scale-[0.98] border border-[rgba(212,175,55,0.45)] text-[#F5D061] text-xs font-semibold font-mono-tabular transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#F5D061] shrink-0" aria-hidden="true" />
              <span>+91 9600664452</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
};
