import React, {useMemo} from 'react';
import {
  Accessibility,
  ArrowUpRight,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Car,
  CloudRain,
  Compass,
  Cpu,
  Droplets,
  Factory,
  FileCheck2,
  Fish,
  Flame,
  FlaskConical,
  Globe,
  GraduationCap,
  Hammer,
  HandHeart,
  HardHat,
  HeartPulse,
  Home,
  Landmark,
  Leaf,
  Mail,
  Map as MapIcon,
  Megaphone,
  Mountain,
  Plane,
  ReceiptText,
  Scale,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Sprout,
  Stethoscope,
  Sun,
  TrainFront,
  Trees,
  Trophy,
  Tv,
  Users,
  Utensils,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  ALL_GOV_PORTAL_ITEMS,
  GOV_PORTAL_CENTRAL_ITEMS,
  GOV_PORTAL_STATE_ITEMS,
  TONE_CLASSES,
  type GovPortalIconName,
  type GovPortalItem,
  type Language,
} from '../data/superAppData';
import {AnimatedHashGrid} from './AnimatedHashGrid';
import {DetailSheetModal} from './DetailSheetModal';
import {SectionTitlePill} from './SectionTitlePill';

interface GovPortalViewProps {
  language: Language;
  activePortalId: string | null;
  onSelectPortal: (portalId: string | null) => void;
}

const GOV_PORTAL_ICONS: Record<
  GovPortalIconName,
  React.ComponentType<{className?: string}>
> = {
  landmark: Landmark,
  'shield-check': ShieldCheck,
  receipt: ReceiptText,
  'cloud-rain': CloudRain,
  sprout: Sprout,
  fish: Fish,
  'book-open': BookOpen,
  'graduation-cap': GraduationCap,
  'heart-pulse': HeartPulse,
  'building-2': Building2,
  trees: Trees,
  car: Car,
  wrench: Wrench,
  droplets: Droplets,
  zap: Zap,
  bus: Bus,
  factory: Factory,
  briefcase: Briefcase,
  cpu: Cpu,
  'hard-hat': HardHat,
  'hand-heart': HandHeart,
  award: Award,
  users: Users,
  accessibility: Accessibility,
  'shopping-bag': ShoppingBag,
  bell: Bell,
  leaf: Leaf,
  home: Home,
  scale: Scale,
  megaphone: Megaphone,
  trophy: Trophy,
  'bar-chart': BarChart3,
  'file-check': FileCheck2,
  globe: Globe,
  train: TrainFront,
  mail: Mail,
  sun: Sun,
  flame: Flame,
  hammer: Hammer,
  flask: FlaskConical,
  utensils: Utensils,
  tv: Tv,
  compass: Compass,
  stethoscope: Stethoscope,
  mountain: Mountain,
  ship: Ship,
  plane: Plane,
  map: MapIcon,
};

export const GovPortalView: React.FC<GovPortalViewProps> = ({
  language,
  activePortalId,
  onSelectPortal,
}) => {
  const selectedPortal = useMemo(
    () => ALL_GOV_PORTAL_ITEMS.find((p) => p.id === activePortalId) ?? null,
    [activePortalId],
  );

  const stateRows = Math.ceil(GOV_PORTAL_STATE_ITEMS.length / 3);
  const centralRows = Math.ceil(GOV_PORTAL_CENTRAL_ITEMS.length / 3);

  const renderTile = (item: GovPortalItem) => {
    const Icon = GOV_PORTAL_ICONS[item.iconName];
    const tone = TONE_CLASSES[item.tone];
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onSelectPortal(item.id)}
        className="group flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 py-2 rounded-xl active:scale-[0.95] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        <div
          className={`w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-[18px] ${tone.bg} shadow-lg flex items-center justify-center group-hover:scale-[1.06] transition-transform`}
        >
          <Icon
            className={`w-[30px] h-[30px] ${tone.icon}`}
            aria-hidden="true"
          />
        </div>
        <span className="ivory-text-primary text-[11px] sm:text-xs font-semibold text-center leading-tight line-clamp-2 max-w-[100px] sm:max-w-[136px]">
          {language === 'ta' ? item.taLabel : item.enLabel}
        </span>
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      <div className="sticky top-[62px] sm:top-[66px] z-20">
        <SectionTitlePill
          icon={Landmark}
          title={
            language === 'ta'
              ? 'அரசு இணையதளங்கள்'
              : 'GOV Portal • State & Central'
          }
          rightSlot={
            <span className="text-[9.5px] sm:text-xs font-mono-tabular font-semibold text-[#F3D36B] whitespace-nowrap">
              {language === 'ta'
                ? '88 அமைச்சகங்கள் & துறைகள்'
                : '88 Ministries & Depts'}
            </span>
          }
        />
      </div>

      {/* Full-Height Scrollable 88-Portal "#" Hash Grid (36 TN State + 52 Central Union Ministries) */}
      <div className="w-full px-0.5 sm:px-2 space-y-2.5 pb-2">
        {/* SECTION 1: TAMIL NADU STATE GOVERNMENT DEPARTMENTS (36) */}
        <div className="flex items-center gap-2 max-w-2xl mx-auto px-2 pt-0.5">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.28)] to-[rgba(212,175,55,0.45)]" />
          <span className="feed-glass-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wide whitespace-nowrap">
            <span className="soft-gold-accent">
              {language === 'ta'
                ? 'தமிழ்நாடு மாநில அரசுத் துறைகள்'
                : 'Tamil Nadu State Portals'}
            </span>
            <span className="ivory-text-primary font-mono-tabular">· 36</span>
          </span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[rgba(212,175,55,0.28)] to-[rgba(212,175,55,0.45)]" />
        </div>

        <AnimatedHashGrid embedded rows={stateRows}>
          {GOV_PORTAL_STATE_ITEMS.map(renderTile)}
        </AnimatedHashGrid>

        {/* SECTION 2: CENTRAL / UNION MINISTRIES OF INDIA (52) */}
        <div className="flex items-center gap-2 max-w-2xl mx-auto px-2 pt-2">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.28)] to-[rgba(212,175,55,0.45)]" />
          <span className="feed-glass-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wide whitespace-nowrap">
            <span className="soft-gold-accent">
              {language === 'ta'
                ? 'மத்திய அரசு அமைச்சகங்கள்'
                : 'Central Government Ministries'}
            </span>
            <span className="ivory-text-primary font-mono-tabular">· 52</span>
          </span>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[rgba(212,175,55,0.28)] to-[rgba(212,175,55,0.45)]" />
        </div>

        <AnimatedHashGrid embedded rows={centralRows}>
          {GOV_PORTAL_CENTRAL_ITEMS.map(renderTile)}
        </AnimatedHashGrid>
      </div>

      {/* Official Department / Ministry Launch Modal */}
      <DetailSheetModal
        isOpen={!!selectedPortal}
        language={language}
        title={
          selectedPortal
            ? language === 'ta'
              ? selectedPortal.taTitle
              : selectedPortal.enTitle
            : ''
        }
        subtitle={
          selectedPortal
            ? `${
                selectedPortal.tier === 'state'
                  ? language === 'ta'
                    ? 'தமிழ்நாடு மாநில அரசுத் துறை'
                    : 'Tamil Nadu State Dept'
                  : language === 'ta'
                    ? 'மத்திய அரசு அமைச்சகம்'
                    : 'Union Ministry of India'
              } · ${selectedPortal.domain}`
            : undefined
        }
        onClose={() => onSelectPortal(null)}
        footer={
          selectedPortal && (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={selectedPortal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/70 transition-colors"
              >
                <span>
                  {language === 'ta'
                    ? `${selectedPortal.domain} திறக்கவும்`
                    : `Open ${selectedPortal.domain}`}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#F3D36B]" />
              </a>
              <button
                type="button"
                onClick={() => onSelectPortal(null)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-[#0A2540] text-xs sm:text-sm font-semibold transition-colors"
              >
                {language === 'ta' ? 'மூடு' : 'Close'}
              </button>
            </div>
          )
        }
      >
        {selectedPortal && (
          <div className="space-y-3">
            <p className="text-sm text-slate-700 leading-relaxed">
              {language === 'ta'
                ? selectedPortal.taDesc
                : selectedPortal.enDesc}
            </p>
            <div className="rounded-xl bg-[#0A2540]/[0.04] border border-[#D4AF37]/45 p-3.5 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-600">
                {language === 'ta'
                  ? 'அதிகாரப்பூர்வ இணைய முகவரி'
                  : 'Official Portal Domain'}
              </span>
              <span className="font-mono-tabular font-bold text-[#0A2540] truncate">
                {selectedPortal.domain}
              </span>
            </div>
          </div>
        )}
      </DetailSheetModal>
    </div>
  );
};
