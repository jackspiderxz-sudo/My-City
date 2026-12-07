import React from 'react';
import {Globe, Menu, Search} from 'lucide-react';
import {
  TAB_META,
  type Language,
  type SuperTabId,
} from '../data/superAppData';
import {PWAInstallBanner} from './PWAInstallBanner';
import {TnEmblem} from './TnEmblem';

interface TopBarProps {
  language: Language;
  globalLanguageId?: string;
  activeTab: SuperTabId;
  onSelectTab: (tab: SuperTabId) => void;
  onChangeLanguage: (lang: Language) => void;
  onOpenDrawer: () => void;
  onOpenSearch: () => void;
}

const DESKTOP_TABS: SuperTabId[] = [
  'home',
  'services',
  'tourism',
  'contacts',
  'govportal',
];

export const TopBar: React.FC<TopBarProps> = ({
  language,
  globalLanguageId,
  activeTab,
  onSelectTab,
  onChangeLanguage,
  onOpenDrawer,
  onOpenSearch,
}) => {
  const activeMeta = TAB_META[activeTab];
  const isTamilSelected = globalLanguageId
    ? globalLanguageId === 'ta'
    : language === 'ta';
  const isEnglishSelected = globalLanguageId
    ? globalLanguageId === 'en' ||
      globalLanguageId === 'en-US' ||
      globalLanguageId === 'en-AU'
    : language === 'en';

  return (
    <header className="sticky top-0 z-40 w-full glass-nav-header text-white">
      <div className="max-w-7xl mx-auto px-2 sm:px-5 lg:px-8 h-15 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-4 min-w-0">
        {/* Left: Hamburger + Emblem + Title & Dynamic Active Tab Subtitle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={language === 'ta' ? 'பக்க மெனு திற' : 'Open navigation menu'}
            className="min-h-[38px] min-w-[36px] sm:min-h-[42px] sm:min-w-[42px] flex items-center justify-center rounded-xl text-[#F5D061] hover:bg-white/10 active:scale-95 transition-all shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <Menu className="w-5 h-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 text-left rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-[#07182B]/45 border border-[rgba(212,175,55,0.45)] flex items-center justify-center shrink-0">
              <TnEmblem size={18} className="sm:w-[22px] sm:h-[22px]" />
            </div>

            <div className="min-w-0">
              <div className="ambient-text-halo font-display text-[11.5px] sm:text-[15px] font-bold text-[#F5F0DC] leading-tight truncate">
                {language === 'ta' ? 'திண்டுக்கல் மாவட்டம்' : 'Dindigul District'}
              </div>
              <div className="ambient-text-halo text-[10px] sm:text-[11px] font-medium text-[#F5D061] leading-tight truncate">
                {language === 'ta' ? activeMeta.taSubtitle : activeMeta.enSubtitle}
              </div>
            </div>
          </button>
        </div>

        {/* Center: Clean Desktop 5-Tab Navigation */}
        <nav
          aria-label={language === 'ta' ? 'முதன்மை பிரிவுகள்' : 'Primary Sections'}
          className="hidden lg:flex items-center gap-6 shrink-0"
        >
          {DESKTOP_TABS.map((tabId) => {
            const meta = TAB_META[tabId];
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => onSelectTab(tabId)}
                className={`ambient-text-halo relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                  isActive ? 'text-[#F5D061]' : 'text-[#EAE2C6]/85 hover:text-[#F5F0DC]'
                }`}
              >
                {language === 'ta' ? meta.taLabel : meta.enLabel}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#F5D061] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search + Globe + Download + [ தமிழ் | English ] (Zero-Clip Mobile Fit) */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={
              language === 'ta' ? 'குரல் / எழுத்துத் தேடல்' : 'Voice & text search'
            }
            title={language === 'ta' ? 'தேடல் & குரல் தேடல்' : 'Search & Voice Search'}
            className="inline-flex items-center justify-center min-h-[34px] min-w-[32px] sm:min-h-[36px] sm:min-w-[36px] rounded-full bg-[#07182B]/40 hover:bg-[#07182B]/60 active:scale-95 text-[#F5D061] border border-[rgba(212,175,55,0.40)] transition-all shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>

          <a
            href="https://dindigul.nic.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              language === 'ta'
                ? 'அதிகாரப்பூர்வ இணையதளம் dindigul.nic.in'
                : 'Open official dindigul.nic.in portal'
            }
            title="https://dindigul.nic.in/"
            className="inline-flex items-center justify-center min-h-[34px] min-w-[32px] sm:min-h-[36px] sm:min-w-[36px] rounded-full bg-[#07182B]/40 hover:bg-[#07182B]/60 active:scale-95 text-[#F5D061] border border-[rgba(212,175,55,0.45)] transition-all shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </a>

          <PWAInstallBanner language={language} variant="icon" />

          {/* Zero-Clip Pill Toggle [ தமிழ் | English ] */}
          <div
            role="group"
            data-no-translate="true"
            aria-label={language === 'ta' ? 'மொழி தேர்வு' : 'Language Toggle'}
            className="inline-flex items-center p-0.5 rounded-full bg-[#07182B]/45 border border-[rgba(212,175,55,0.45)] shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('ta')}
              aria-pressed={isTamilSelected}
              className={`min-h-[28px] sm:min-h-[30px] px-1.5 sm:px-2.5 py-0.5 rounded-full text-[9.5px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                isTamilSelected
                  ? 'bg-[#D4AF37] text-[#0A2540]'
                  : 'ambient-text-halo text-[#EAE2C6] hover:text-white'
              }`}
            >
              தமிழ்
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={isEnglishSelected}
              className={`min-h-[28px] sm:min-h-[30px] px-1.5 sm:px-2.5 py-0.5 rounded-full text-[9.5px] sm:text-xs font-bold transition-all whitespace-nowrap ${
                isEnglishSelected
                  ? 'bg-[#D4AF37] text-[#0A2540]'
                  : 'ambient-text-halo text-[#EAE2C6] hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
