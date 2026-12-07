/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Check} from 'lucide-react';
import {AboutInitiativeModal} from './components/AboutInitiativeModal';
import type {FontScale} from './components/AccessibilityMenu';
import {AmbientValleyBackdrop} from './components/AmbientValleyBackdrop';
import {ContactsGridView} from './components/ContactsGridView';
import type {DistrictDirectorySection} from './components/DistrictDirectoryModal';
import {GlobalSearchModal} from './components/GlobalSearchModal';
import {GovPortalView} from './components/GovPortalView';
import {HomeView} from './components/HomeView';
import {MobileBottomNav} from './components/MobileBottomNav';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PersistentHeroBanner} from './components/PersistentHeroBanner';
import {ServicesGridView} from './components/ServicesGridView';
import {SideDrawer} from './components/SideDrawer';
import {SplashScreen} from './components/SplashScreen';
import {TopBar} from './components/TopBar';
import {TourismGridView} from './components/TourismGridView';
import type {Language, SuperTabId} from './data/superAppData';
import {findWorldLanguage} from './data/worldLanguages';
import {
  applyDomTranslation,
  restoreOriginalDomText,
} from './utils/globalTranslator';
import {shareLiveApp} from './utils/shareApp';

const LANGUAGE_KEY = 'dindigul_language_v1';
const GLOBAL_LANGUAGE_KEY = 'dindigul_global_lang_v1';
const FONT_SCALE_KEY = 'dindigul_font_scale_v1';
const HIGH_CONTRAST_KEY = 'dindigul_high_contrast_v1';

const FONT_SIZE_MAP: Record<FontScale, string> = {
  sm: '14.5px',
  md: '16px',
  lg: '18px',
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<SuperTabId>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [activeTourismId, setActiveTourismId] = useState<string | null>(null);
  const [activeGovPortalId, setActiveGovPortalId] = useState<string | null>(
    null,
  );
  const [directorySection, setDirectorySection] =
    useState<DistrictDirectorySection | null>(null);

  const [globalLanguageId, setGlobalLanguageId] = useState<string>(() => {
    try {
      const savedGlobal = localStorage.getItem(GLOBAL_LANGUAGE_KEY);
      if (savedGlobal) return findWorldLanguage(savedGlobal).id;
      const savedBase = localStorage.getItem(LANGUAGE_KEY);
      return savedBase === 'en' ? 'en' : 'ta';
    } catch {
      return 'ta';
    }
  });

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const savedGlobal = localStorage.getItem(GLOBAL_LANGUAGE_KEY);
      if (savedGlobal) {
        return findWorldLanguage(savedGlobal).translateCode === 'ta'
          ? 'ta'
          : 'en';
      }
      const saved = localStorage.getItem(LANGUAGE_KEY);
      return saved === 'en' ? 'en' : 'ta';
    } catch {
      return 'ta';
    }
  });

  const [fontScale, setFontScale] = useState<FontScale>(() => {
    try {
      const saved = localStorage.getItem(FONT_SCALE_KEY);
      return saved === 'sm' || saved === 'lg' ? saved : 'md';
    } catch {
      return 'md';
    }
  });

  const [highContrast, setHighContrast] = useState<boolean>(() => {
    try {
      return localStorage.getItem(HIGH_CONTRAST_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const handleSelectGlobalLanguage = (langId: string) => {
    const selected = findWorldLanguage(langId);
    setGlobalLanguageId(selected.id);
    setLanguage(selected.translateCode === 'ta' ? 'ta' : 'en');
  };

  useEffect(() => {
    const selected = findWorldLanguage(globalLanguageId);
    document.documentElement.lang = selected.translateCode;
    // Keep layout direction fixed LTR so glassmorphism, # comet grid & header never flip
    document.documentElement.dir = 'ltr';

    try {
      localStorage.setItem(GLOBAL_LANGUAGE_KEY, selected.id);
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // Ignore storage failures
    }

    const rootEl = document.getElementById('root');
    if (!rootEl) return;

    if (selected.translateCode === 'ta' || selected.translateCode === 'en') {
      restoreOriginalDomText(rootEl);
      return;
    }

    // Wait until base React DOM renders clean English source nodes before translating
    if (language !== 'en') return;

    let rafId = 0;
    let debounceTimer: number | null = null;
    let isMutating = false;

    const runTranslation = () => {
      if (isMutating) return;
      isMutating = true;
      void applyDomTranslation(rootEl, selected.translateCode).finally(() => {
        isMutating = false;
      });
    };

    rafId = window.requestAnimationFrame(runTranslation);

    const observer = new MutationObserver(() => {
      if (isMutating) return;
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer);
      }
      debounceTimer = window.setTimeout(runTranslation, 110);
    });

    observer.observe(rootEl, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer);
      }
      observer.disconnect();
    };
  }, [globalLanguageId, language]);

  // Immediate translation paint pass when switching tabs or dismissing Splash Screen
  useEffect(() => {
    const selected = findWorldLanguage(globalLanguageId);
    if (
      selected.translateCode === 'ta' ||
      selected.translateCode === 'en' ||
      language !== 'en'
    ) {
      return;
    }
    const rootEl = document.getElementById('root');
    if (!rootEl) return;

    const rafId = window.requestAnimationFrame(() => {
      void applyDomTranslation(rootEl, selected.translateCode);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activeTab, showSplash, globalLanguageId, language]);

  useEffect(() => {
    document.documentElement.style.fontSize = FONT_SIZE_MAP[fontScale];
    try {
      localStorage.setItem(FONT_SCALE_KEY, fontScale);
    } catch {
      // Ignore storage failures
    }
  }, [fontScale]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
    try {
      localStorage.setItem(HIGH_CONTRAST_KEY, String(highContrast));
    } catch {
      // Ignore storage failures
    }
  }, [highContrast]);

  const handleSelectTab = (tab: SuperTabId) => {
    setActiveTab(tab);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenService = (serviceId: string) => {
    setActiveTab('services');
    setActiveServiceId(serviceId);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenTourism = (tourismId: string) => {
    setActiveTab('tourism');
    setActiveTourismId(tourismId);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenGovPortal = (portalId: string) => {
    setActiveTab('govportal');
    setActiveGovPortalId(portalId);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenDirectorySection = (section: DistrictDirectorySection) => {
    setActiveTab('contacts');
    setDirectorySection(section);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleResetAccessibility = () => {
    setFontScale('md');
    setHighContrast(false);
  };

  const handleShareApp = async () => {
    const result = await shareLiveApp(language);
    if (result === 'shared') {
      setShareFeedback(
        language === 'ta'
          ? 'பகிர்வு வெற்றிகரமாக முடிந்தது'
          : 'Shared successfully',
      );
      window.setTimeout(() => setShareFeedback(null), 2400);
    } else if (result === 'copied') {
      setShareFeedback(
        language === 'ta'
          ? 'இணைப்பு நகலெடுக்கப்பட்டது — WhatsApp-இல் ஒட்டலாம்'
          : 'App link copied — paste in WhatsApp',
      );
      window.setTimeout(() => setShareFeedback(null), 2800);
    } else if (result === 'failed') {
      setAboutOpen(true);
    }
  };

  const isFixedViewportTab = activeTab === 'contacts';

  return (
    <div
      className={
        isFixedViewportTab
          ? 'relative h-[100dvh] w-full overflow-hidden flex flex-col text-slate-900'
          : 'relative min-h-[100dvh] w-full overflow-x-clip flex flex-col text-slate-900 pb-[84px] lg:pb-6'
      }
    >
      {/* Full-Viewport Edge-to-Edge Living Nature & Rain Backdrop (top: 0 to bottom: 0, behind Header & Bottom Nav) */}
      <AmbientValleyBackdrop />

      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <TopBar
        language={language}
        globalLanguageId={globalLanguageId}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onChangeLanguage={handleSelectGlobalLanguage}
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main
        className={
          isFixedViewportTab
            ? 'relative z-10 flex-1 min-h-0 flex flex-col gap-2 sm:gap-3 w-full max-w-5xl mx-auto px-1.5 sm:px-5 lg:px-8 pt-2 pb-[84px] lg:pb-4 overflow-hidden'
            : 'relative z-10 flex-1 w-full max-w-5xl mx-auto px-1.5 sm:px-5 lg:px-8 pt-2 sm:pt-3 flex flex-col gap-2.5 sm:gap-3.5'
        }
      >
        {/* Solid, Unobstructed 85% Kodaikanal Scenic Hero Banner (scrolls away naturally on Home, Services, Tourism & GOV Portal) */}
        <div className="relative z-10 shrink-0">
          <PersistentHeroBanner
            language={language}
            compact={activeTab !== 'home'}
          />
        </div>

        <div
          className={
            isFixedViewportTab
              ? 'relative z-10 flex-1 min-h-0 flex flex-col'
              : 'relative z-20 flex-1'
          }
        >
          {activeTab === 'home' && (
            <HomeView
              language={language}
              onQuickServiceSelect={handleOpenService}
              onOpenKodaikanalPass={() => handleOpenTourism('tour-guna')}
            />
          )}

          {activeTab === 'services' && (
            <ServicesGridView
              language={language}
              activeServiceId={activeServiceId}
              onSelectService={setActiveServiceId}
            />
          )}

          {activeTab === 'tourism' && (
            <TourismGridView
              language={language}
              activeTourismId={activeTourismId}
              onSelectTourism={setActiveTourismId}
            />
          )}

          {activeTab === 'contacts' && (
            <ContactsGridView
              language={language}
              directorySection={directorySection}
              onSelectDirectorySection={setDirectorySection}
              shareFeedback={shareFeedback}
              onShareApp={handleShareApp}
            />
          )}

          {activeTab === 'govportal' && (
            <GovPortalView
              language={language}
              activePortalId={activeGovPortalId}
              onSelectPortal={setActiveGovPortalId}
            />
          )}
        </div>
      </main>

      <MobileBottomNav
        language={language}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <SideDrawer
        isOpen={drawerOpen}
        language={language}
        globalLanguageId={globalLanguageId}
        activeTab={activeTab}
        fontScale={fontScale}
        highContrast={highContrast}
        onClose={() => setDrawerOpen(false)}
        onSelectTab={handleSelectTab}
        onSelectGlobalLanguage={handleSelectGlobalLanguage}
        onChangeFontScale={setFontScale}
        onToggleHighContrast={() => setHighContrast((prev) => !prev)}
        onResetAccessibility={handleResetAccessibility}
        onOpenQRModal={() => setAboutOpen(true)}
        onOpenHandbooks={() => handleOpenDirectorySection('handbooks')}
        onShareApp={handleShareApp}
      />

      <GlobalSearchModal
        isOpen={searchOpen}
        language={language}
        onClose={() => setSearchOpen(false)}
        onNavigateTab={handleSelectTab}
        onOpenService={handleOpenService}
        onOpenTourism={handleOpenTourism}
        onOpenGovPortal={handleOpenGovPortal}
        onOpenDirectorySection={handleOpenDirectorySection}
      />

      <AboutInitiativeModal
        isOpen={aboutOpen}
        language={language}
        shareFeedback={shareFeedback}
        onShare={handleShareApp}
        onClose={() => setAboutOpen(false)}
      />

      <OfflineIndicator language={language} />

      {shareFeedback && !aboutOpen && directorySection !== 'jkrd' && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 z-50 inline-flex items-center gap-2 rounded-xl bg-[#0A2540] border border-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-white shadow-xl"
        >
          <Check
            className="w-4 h-4 text-emerald-400 shrink-0"
            aria-hidden="true"
          />
          <span>{shareFeedback}</span>
        </div>
      )}
    </div>
  );
}
