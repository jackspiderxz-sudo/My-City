import React, {useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Flame,
  GraduationCap,
  Headset,
  HeartHandshake,
  Landmark,
  PhoneCall,
  Shield,
  ShieldAlert,
  Siren,
  Zap,
} from 'lucide-react';
import {
  CONTACTS_GRID_ITEMS,
  TONE_CLASSES,
  type ContactGridItem,
  type Language,
} from '../data/superAppData';
import {AnimatedHashGrid} from './AnimatedHashGrid';
import {DetailSheetModal} from './DetailSheetModal';
import {
  DistrictDirectoryModal,
  type DistrictDirectorySection,
} from './DistrictDirectoryModal';
import {SectionTitlePill} from './SectionTitlePill';

interface ContactsGridViewProps {
  language: Language;
  directorySection: DistrictDirectorySection | null;
  onSelectDirectorySection: (section: DistrictDirectorySection | null) => void;
  shareFeedback: string | null;
  onShareApp: () => void;
}

const CONTACT_ICONS: Record<
  ContactGridItem['iconName'],
  React.ComponentType<{className?: string}>
> = {
  'shield-alert': ShieldAlert,
  siren: Siren,
  flame: Flame,
  'heart-handshake': HeartHandshake,
  shield: Shield,
  headset: Headset,
  landmark: Landmark,
  zap: Zap,
  'graduation-cap': GraduationCap,
};

export const ContactsGridView: React.FC<ContactsGridViewProps> = ({
  language,
  directorySection,
  onSelectDirectorySection,
  shareFeedback,
  onShareApp,
}) => {
  const [activeDrawerId, setActiveDrawerId] = useState<string | null>(null);

  const selectedDrawer = useMemo(
    () => CONTACTS_GRID_ITEMS.find((c) => c.id === activeDrawerId) ?? null,
    [activeDrawerId],
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 sm:gap-2.5">
      <SectionTitlePill
        icon={PhoneCall}
        title={
          language === 'ta'
            ? 'அவசர உதவி எண்கள் & மாவட்ட விவரம்'
            : 'Important Contacts & Directory'
        }
        rightSlot={
          <span className="text-[10.5px] sm:text-xs font-mono-tabular font-semibold text-[#F3D36B]">
            24×7 SOS
          </span>
        }
      />

      {/* Animated "#" Hash Grid with Running Golden Comet Shimmer */}
      <AnimatedHashGrid>
        {CONTACTS_GRID_ITEMS.map((item) => {
          const Icon = CONTACT_ICONS[item.iconName];
          const tone = TONE_CLASSES[item.tone];

          const tileInner = (
            <>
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
            </>
          );

          if (item.directTel) {
            return (
              <a
                key={item.id}
                href={`tel:${item.directTel}`}
                aria-label={`${language === 'ta' ? item.taLabel : item.enLabel} — ${item.directTel}`}
                className="group flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 py-1.5 rounded-xl active:scale-[0.95] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                {tileInner}
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.isDistrictDirectory) {
                  onSelectDirectorySection('overview');
                } else {
                  setActiveDrawerId(item.id);
                }
              }}
              className="group flex flex-col items-center justify-center gap-1.5 sm:gap-2 px-1 py-1.5 rounded-xl active:scale-[0.95] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              {tileInner}
            </button>
          );
        })}
      </AnimatedHashGrid>

      {/* Executive District Directory Modal (Slot 6) */}
      <DistrictDirectoryModal
        isOpen={directorySection !== null}
        initialSection={directorySection ?? 'overview'}
        language={language}
        shareFeedback={shareFeedback}
        onShareApp={onShareApp}
        onClose={() => onSelectDirectorySection(null)}
      />

      {/* Offline Directory Drawer for Hospitals / Utilities / Civic & Education */}
      <DetailSheetModal
        isOpen={!!selectedDrawer}
        language={language}
        title={
          selectedDrawer
            ? language === 'ta'
              ? (selectedDrawer.drawerTitleTa ?? selectedDrawer.taLabel)
              : (selectedDrawer.drawerTitleEn ?? selectedDrawer.enLabel)
            : ''
        }
        subtitle={
          language === 'ta'
            ? 'ஆஃப்லைனிலும் அணுகக்கூடிய அதிகாரப்பூர்வ தொடர்புகள்'
            : 'Offline-ready district utility & emergency contacts'
        }
        onClose={() => setActiveDrawerId(null)}
        footer={
          selectedDrawer && (
            <div className="flex flex-col sm:flex-row gap-2.5">
              {selectedDrawer.portalUrl && (
                <a
                  href={selectedDrawer.portalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/70 transition-colors"
                >
                  <span>
                    {language === 'ta'
                      ? 'முழு இணைய வழிகாட்டி (dindigul.nic.in)'
                      : 'Full Directory on dindigul.nic.in'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F3D36B]" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveDrawerId(null)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-[#0A2540] text-xs sm:text-sm font-semibold transition-colors"
              >
                {language === 'ta' ? 'மூடு' : 'Close'}
              </button>
            </div>
          )
        }
      >
        {selectedDrawer?.entries && (
          <div className="space-y-3">
            {selectedDrawer.entries.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0A2540]">
                    {language === 'ta' ? entry.taName : entry.enName}
                  </div>
                  <div className="text-xs font-medium text-[#6B1D2F] mt-0.5">
                    {language === 'ta' ? entry.taRole : entry.enRole}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {language === 'ta' ? entry.taNote : entry.enNote}
                  </div>
                </div>

                <a
                  href={`tel:${entry.phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-[#F3D36B] text-xs font-bold font-mono-tabular border border-[#D4AF37]/60 shrink-0 whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{entry.phone}</span>
                </a>
              </div>
            ))}
          </div>
        )}
      </DetailSheetModal>
    </div>
  );
};
