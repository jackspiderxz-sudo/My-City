import React, {useMemo, useRef, useState} from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  FileCheck2,
  FileText,
  Map as MapIcon,
  Megaphone,
  MessageSquareText,
  Mountain,
  Radio,
  Scale,
  Vote,
  Zap,
} from 'lucide-react';
import {
  DISTRICT_FEED_ITEMS,
  FEED_FILTER_PILLS,
  QUICK_ACCESS_SHORTCUTS,
  TONE_CLASSES,
  type FeedCategory,
  type Language,
  type QuickAccessShortcut,
} from '../data/superAppData';
import {SectionTitlePill} from './SectionTitlePill';

interface HomeViewProps {
  language: Language;
  onQuickServiceSelect: (serviceId: string) => void;
  onOpenKodaikanalPass: () => void;
}

const SHORTCUT_ICONS: Record<
  QuickAccessShortcut['iconName'],
  React.ComponentType<{className?: string}>
> = {
  'file-check': FileCheck2,
  map: MapIcon,
  mountain: Mountain,
  briefcase: Briefcase,
  'file-text': FileText,
  'message-square': MessageSquareText,
  vote: Vote,
  award: Award,
  scale: Scale,
  megaphone: Megaphone,
};

export const HomeView: React.FC<HomeViewProps> = ({
  language,
  onQuickServiceSelect,
  onOpenKodaikanalPass,
}) => {
  const [activeCategory, setActiveCategory] = useState<FeedCategory>('all');
  const feedSectionRef = useRef<HTMLElement | null>(null);

  const filteredFeed = useMemo(() => {
    if (activeCategory === 'all') return DISTRICT_FEED_ITEMS;
    return DISTRICT_FEED_ITEMS.filter((item) =>
      item.categories.includes(activeCategory),
    );
  }, [activeCategory]);

  const handleShortcutClick = (shortcut: QuickAccessShortcut) => {
    if (shortcut.id === 'qa-kodaikanal') {
      onOpenKodaikanalPass();
      return;
    }
    if (shortcut.feedFilter) {
      setActiveCategory(shortcut.feedFilter);
      feedSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      return;
    }
    if (shortcut.serviceModalId) {
      onQuickServiceSelect(shortcut.serviceModalId);
    }
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* UNIFIED QUICK ACCESS CONTAINER — Single Combined Frosted-Navy Glass Layout */}
      <section
        aria-labelledby="quick-access-heading"
        className="unified-quick-access-box overflow-hidden"
      >
        {/* Compact Mini-Header Pill Bar inside Unified Box */}
        <div className="px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2 border-b border-[rgba(212,175,55,0.15)]">
          <div className="inline-flex items-center gap-2 min-w-0 px-2.5 py-0.5 rounded-full bg-[#07182B]/35 border border-[rgba(212,175,55,0.22)]">
            <span
              className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-gradient-to-br from-[#FFF2B2] via-[#D4AF37] to-[#9E7814] text-[#0A2540] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            </span>
            <h1
              id="quick-access-heading"
              className="ivory-text-primary font-display text-[11.5px] sm:text-xs font-bold tracking-wide truncate"
            >
              {language === 'ta' ? 'விரைவு அணுகல்' : 'Quick Access'}
            </h1>
          </div>

          <span className="soft-gold-accent text-[10.5px] sm:text-xs font-semibold whitespace-nowrap shrink-0">
            {language === 'ta' ? '10 சேவைகள் →' : '10 Services →'}
          </span>
        </div>

        {/* Horizontal-Scrolling Service Tiles */}
        <div className="px-2.5 py-3 sm:px-4 sm:py-3.5">
          <div className="flex items-start gap-2.5 sm:gap-3.5 overflow-x-auto no-scrollbar pb-0.5">
            {QUICK_ACCESS_SHORTCUTS.map((item) => {
              const Icon = SHORTCUT_ICONS[item.iconName];
              const tone = TONE_CLASSES[item.tone];
              const isDirectExternal =
                item.id !== 'qa-kodaikanal' &&
                !item.feedFilter &&
                !item.serviceModalId;

              const tileContent = (
                <>
                  <div
                    className={`w-12 h-12 sm:w-13 sm:h-13 rounded-2xl ${tone.bg} shadow-md flex items-center justify-center group-hover:scale-[1.06] transition-transform`}
                  >
                    <Icon
                      className={`w-5 h-5 sm:w-6 sm:h-6 ${tone.icon}`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="ivory-text-primary text-[10px] sm:text-[11px] font-semibold text-center leading-tight line-clamp-2 w-full">
                    {language === 'ta' ? item.taLabel : item.enLabel}
                  </span>
                </>
              );

              if (isDirectExternal) {
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-1.5 w-[66px] sm:w-[78px] shrink-0 active:scale-[0.95] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded-xl"
                  >
                    {tileContent}
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleShortcutClick(item)}
                  className="group flex flex-col items-center gap-1.5 w-[66px] sm:w-[78px] shrink-0 active:scale-[0.95] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] rounded-xl"
                >
                  {tileContent}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION D: DISTRICT FEED & LIVE PULSE TITLE PILL + FILTER PILLS + TRANSLUCENT GLASS CARDS */}
      <section
        ref={feedSectionRef}
        aria-labelledby="district-feed-heading"
        className="space-y-3"
      >
        <SectionTitlePill
          id="district-feed-heading"
          as="h2"
          variant="translucent"
          icon={Radio}
          title={
            language === 'ta'
              ? 'மாவட்ட நேரலை & அறிவிப்புகள்'
              : 'District Feed & Live Pulse'
          }
          rightSlot={
            <a
              href="https://dindigul.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="soft-gold-accent inline-flex items-center gap-1 text-[10.5px] sm:text-xs font-semibold font-mono-tabular hover:opacity-100 whitespace-nowrap transition-opacity"
            >
              <span>dindigul.nic.in</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          }
        />

        {/* Horizontal Scrollable Filter Pills */}
        <div
          role="tablist"
          aria-label={
            language === 'ta' ? 'செய்தி வடிகட்டிகள்' : 'District Feed Filters'
          }
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
        >
          {FEED_FILTER_PILLS.map((pill) => {
            const isSelected = activeCategory === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(pill.id)}
                className={`min-h-[36px] sm:min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                  isSelected
                    ? 'bg-[#D4AF37] text-[#0A2540] shadow-md'
                    : 'bg-[#07182B]/30 backdrop-blur-[3px] border border-[rgba(212,175,55,0.25)] hover:bg-[#07182B]/45 ivory-text-primary'
                }`}
              >
                {language === 'ta' ? pill.ta : pill.en}
              </button>
            );
          })}
        </div>

        {/* Interactive Live Feed Cards — 30% Translucent Navy Glass + Warm Champagne Ivory Typography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-3.5">
          {filteredFeed.map((item) => (
            <a
              key={item.id}
              href="https://dindigul.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="group feed-glass-card rounded-2xl p-4 sm:p-4.5 transition-all flex flex-col justify-between gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-[11px] font-semibold">
                  <span className="soft-gold-accent">
                    {language === 'ta' ? item.taCategory : item.enCategory}
                  </span>
                  <span aria-hidden="true" className="soft-gold-accent opacity-70">
                    ·
                  </span>
                  <span className="ivory-text-muted font-mono-tabular">
                    {item.dateDisplay}
                  </span>
                </div>

                <h3 className="ivory-text-primary font-display text-sm sm:text-[15px] font-bold mt-1 leading-snug group-hover:opacity-95 transition-opacity">
                  {language === 'ta' ? item.taTitle : item.enTitle}
                </h3>

                <p className="ivory-text-muted text-xs mt-1 leading-relaxed line-clamp-2">
                  {language === 'ta' ? item.taSummary : item.enSummary}
                </p>
              </div>

              <div className="relative z-10 pt-2 border-t border-[rgba(212,175,55,0.18)] flex items-center justify-between gap-2 text-[11px]">
                <span className="ivory-text-muted font-medium truncate">
                  {language === 'ta' ? item.taDept : item.enDept}
                </span>
                <span className="soft-gold-accent inline-flex items-center gap-1 font-bold whitespace-nowrap shrink-0">
                  <span>{language === 'ta' ? 'பார்க்க' : 'Open'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
