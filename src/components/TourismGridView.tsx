import React, {useEffect, useMemo, useState} from 'react';
import {
  Award,
  BookOpen,
  Building2,
  Bus,
  Castle,
  Clock,
  Compass,
  Droplets,
  Flame,
  Flower2,
  Landmark,
  Lock,
  MapPin,
  Mountain,
  Music,
  Plane,
  Route,
  Search,
  ShoppingBag,
  Sparkles,
  Sprout,
  TrainFront,
  Trees,
  Trophy,
  Utensils,
  Waves,
  X,
} from 'lucide-react';
import {TONE_CLASSES, type Language} from '../data/superAppData';
import {
  ENCYCLOPEDIA_CATEGORIES,
  TRANSIT_HUB_MODES,
  type EncyclopediaCategoryId,
  type EncyclopediaIconName,
} from '../data/dindigulTransitData';
import {DINDIGUL_100_TILES} from '../data/dindigulTownsTiles';
import {AnimatedHashGrid} from './AnimatedHashGrid';
import {SectionTitlePill} from './SectionTitlePill';

interface TourismGridViewProps {
  language: Language;
  activeTourismId: string | null;
  onSelectTourism: (id: string | null) => void;
}

const TILE_ICONS: Record<
  EncyclopediaIconName,
  React.ComponentType<{className?: string}>
> = {
  plane: Plane,
  train: TrainFront,
  road: Route,
  bus: Bus,
  mountain: Mountain,
  waves: Waves,
  trees: Trees,
  droplets: Droplets,
  flower: Flower2,
  landmark: Landmark,
  castle: Castle,
  flame: Flame,
  trophy: Trophy,
  book: BookOpen,
  sparkles: Sparkles,
  music: Music,
  lock: Lock,
  sprout: Sprout,
  utensils: Utensils,
  'shopping-bag': ShoppingBag,
  award: Award,
  'map-pin': MapPin,
  compass: Compass,
  building: Building2,
};

const TRANSIT_CARD_ICONS = {
  plane: Plane,
  train: TrainFront,
  road: Route,
} as const;

export const TourismGridView: React.FC<TourismGridViewProps> = ({
  language,
  activeTourismId,
  onSelectTourism,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<EncyclopediaCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUpdateSoon, setShowUpdateSoon] = useState(false);

  const isModalOpen = showUpdateSoon || Boolean(activeTourismId);

  const handleCloseModal = () => {
    setShowUpdateSoon(false);
    if (activeTourismId) {
      onSelectTourism(null);
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen, activeTourismId]);

  const filteredTiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DINDIGUL_100_TILES.filter((tile) => {
      if (selectedCategory !== 'all' && tile.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = `${tile.taLabel} ${tile.enLabel}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const gridRows = Math.max(1, Math.ceil(filteredTiles.length / 3));

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      {/* Sticky 22% Translucent Glass Section Header (Hero collapses naturally on scroll) */}
      <div className="sticky top-[62px] sm:top-[66px] z-20">
        <SectionTitlePill
          icon={Compass}
          title={
            language === 'ta'
              ? 'சுற்றுலா & பண்பாட்டுப் பாரம்பரியம்'
              : 'Tourism & Heritage'
          }
          rightSlot={
            <span className="text-[10.5px] sm:text-xs font-mono-tabular font-semibold text-[#F3D36B]">
              {filteredTiles.length} / {DINDIGUL_100_TILES.length}
            </span>
          }
        />
      </div>

      {/* 1. Top 3 Transit Cards — Icon + Main Title ONLY */}
      <section
        aria-label={
          language === 'ta'
            ? 'போக்குவரத்து இணைப்புகள்'
            : 'Transit Connectivity'
        }
        className="w-full max-w-2xl mx-auto px-0.5 sm:px-2"
      >
        <div className="rounded-2xl bg-[rgba(7,24,43,0.42)] backdrop-blur-[4px] border border-[rgba(212,175,55,0.34)] p-2.5 sm:p-3">
          <div className="grid grid-cols-3 gap-2">
            {TRANSIT_HUB_MODES.map((mode) => {
              const Icon = TRANSIT_CARD_ICONS[mode.iconName];
              const tone = TONE_CLASSES[mode.tone];
              const title =
                mode.id === 'transit-roadways'
                  ? language === 'ta'
                    ? 'சாலை மார்க்கம்'
                    : 'Roadways'
                  : language === 'ta'
                    ? mode.taLabel
                    : mode.enLabel;

              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setShowUpdateSoon(true)}
                  className="group min-h-[82px] rounded-xl bg-[rgba(6,21,38,0.68)] hover:bg-[rgba(6,21,38,0.88)] border border-[rgba(212,175,55,0.38)] hover:border-[#F5D061] px-2 py-2.5 flex flex-col items-center justify-center text-center gap-2 active:scale-[0.97] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <div
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${tone.bg} shadow-md flex items-center justify-center group-hover:scale-105 transition-transform`}
                  >
                    <Icon
                      className={`w-5 h-5 ${tone.icon}`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="ivory-text-primary text-[11px] sm:text-xs font-bold leading-tight line-clamp-1">
                    {title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. In-Tab Search Bar & Category Filter Controls */}
      <section
        aria-label={
          language === 'ta'
            ? 'சுற்றுலா தேடல் மற்றும் பிரிவுகள்'
            : 'Tourism Search and Categories'
        }
        className="w-full max-w-2xl mx-auto px-0.5 sm:px-2 space-y-2"
      >
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#F5D061] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'ta'
                ? 'இடங்கள், கோயில்கள், அருவிகள், ஊர்கள் தேடுக...'
                : 'Search places, temples, hills, GI tags, towns...'
            }
            aria-label={
              language === 'ta' ? 'சுற்றுலாத் தேடல்' : 'Search tourism places'
            }
            className="w-full min-h-[42px] pl-9 pr-9 py-2 rounded-xl bg-[rgba(6,21,38,0.68)] backdrop-blur-[4px] border border-[rgba(212,175,55,0.38)] focus:border-[#F5D061] focus:outline-none text-xs sm:text-sm text-[#F5F0DC] placeholder:text-[#EAE2C6]/65"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={language === 'ta' ? 'தேடலை அழி' : 'Clear search'}
              className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-lg text-[#EAE2C6] hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Scrollable Interactive Category Filter Buttons */}
        <div
          role="tablist"
          aria-label={
            language === 'ta' ? 'சுற்றுலா பிரிவுகள்' : 'Tourism Categories'
          }
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          {ENCYCLOPEDIA_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold border transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#0A2540] border-[#F5D061] font-bold shadow-xs'
                    : 'bg-[rgba(7,24,43,0.48)] hover:bg-[rgba(7,24,43,0.75)] text-[#F5F0DC] border-[rgba(212,175,55,0.3)]'
                }`}
              >
                {language === 'ta' ? cat.taLabel : cat.enLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. 100-Tile Scrollable 3-Column "#" Running-Comet Grid — Icon + Main Title ONLY */}
      <div className="w-full px-0.5 sm:px-2 pb-3">
        {filteredTiles.length === 0 ? (
          <div className="max-w-2xl mx-auto rounded-2xl bg-[rgba(6,21,38,0.68)] border border-[rgba(212,175,55,0.35)] p-6 text-center space-y-3">
            <p className="text-sm font-semibold text-[#F5F0DC]">
              {language === 'ta'
                ? 'பொருந்தும் பதிவு கிடைக்கவில்லை.'
                : 'No matching items found.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0A2540] text-xs font-bold"
            >
              {language === 'ta' ? 'அனைத்தையும் காட்டு' : 'Show All 100'}
            </button>
          </div>
        ) : (
          <AnimatedHashGrid embedded rows={gridRows}>
            {filteredTiles.map((tile) => {
              const Icon = TILE_ICONS[tile.iconName];
              const tone = TONE_CLASSES[tile.tone];
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => setShowUpdateSoon(true)}
                  className="group flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 py-2 rounded-xl active:scale-[0.95] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <div
                    className={`w-14 h-14 sm:w-[64px] sm:h-[64px] rounded-[16px] ${tone.bg} shadow-lg flex items-center justify-center group-hover:scale-[1.06] transition-transform`}
                  >
                    <Icon
                      className={`w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] ${tone.icon}`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="ivory-text-primary text-[11px] sm:text-xs font-semibold text-center leading-tight line-clamp-2 max-w-[104px] sm:max-w-[144px]">
                    {language === 'ta' ? tile.taLabel : tile.enLabel}
                  </span>
                </button>
              );
            })}
          </AnimatedHashGrid>
        )}
      </div>

      {/* Minimal Frosted Navy-Gold "Update Soon" Modal — Strictly Zero Unverified Text */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030C17]/75 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tourism-update-soon-title"
          onClick={handleCloseModal}
        >
          <div
            className="w-full max-w-[300px] rounded-2xl bg-[rgba(6,21,38,0.95)] backdrop-blur-md border border-[#D4AF37]/65 shadow-2xl px-6 py-7 flex flex-col items-center text-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/55 flex items-center justify-center shadow-inner">
              <Clock
                className="w-7 h-7 text-[#F5D061]"
                aria-hidden="true"
              />
            </div>

            <h2
              id="tourism-update-soon-title"
              className="font-display text-lg font-bold text-[#F5F0DC] tracking-wide"
            >
              {language === 'ta' ? 'விரைவில் புதுப்பிக்கப்படும்' : 'Update Soon'}
            </h2>

            <button
              type="button"
              onClick={handleCloseModal}
              className="w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#e3be4b] active:scale-[0.98] text-[#0A2540] text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5D061]"
            >
              {language === 'ta' ? 'மூடுக' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
