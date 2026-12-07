import React, {useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Baby,
  Briefcase,
  Building,
  Building2,
  Car,
  CheckCircle2,
  CreditCard,
  Factory,
  FileCheck2,
  Fingerprint,
  FolderLock,
  GraduationCap,
  HardHat,
  Heart,
  Landmark,
  LayoutGrid,
  Map as MapIcon,
  Plane,
  ReceiptText,
  Search,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Sprout,
  Users,
  Utensils,
  Vote,
} from 'lucide-react';
import {
  CITIZEN_SERVICES_GRID,
  DISTRICT_DEPARTMENTS,
  TONE_CLASSES,
  type Language,
  type ServiceGridItem,
} from '../data/superAppData';
import {AnimatedHashGrid} from './AnimatedHashGrid';
import {DetailSheetModal} from './DetailSheetModal';
import {SectionTitlePill} from './SectionTitlePill';

interface ServicesGridViewProps {
  language: Language;
  activeServiceId: string | null;
  onSelectService: (serviceId: string | null) => void;
}

const SERVICE_ICONS: Record<
  ServiceGridItem['iconName'],
  React.ComponentType<{className?: string}>
> = {
  baby: Baby,
  fingerprint: Fingerprint,
  'file-check': FileCheck2,
  'folder-lock': FolderLock,
  'graduation-cap': GraduationCap,
  landmark: Landmark,
  'credit-card': CreditCard,
  vote: Vote,
  car: Car,
  plane: Plane,
  briefcase: Briefcase,
  'shield-check': ShieldCheck,
  heart: Heart,
  'shopping-bag': ShoppingBag,
  map: MapIcon,
  users: Users,
  sprout: Sprout,
  'hard-hat': HardHat,
  factory: Factory,
  receipt: ReceiptText,
  utensils: Utensils,
  ship: Ship,
  'building-2': Building2,
  building: Building,
};

export const ServicesGridView: React.FC<ServicesGridViewProps> = ({
  language,
  activeServiceId,
  onSelectService,
}) => {
  const [deptQuery, setDeptQuery] = useState('');

  const selectedService = useMemo(
    () => CITIZEN_SERVICES_GRID.find((s) => s.id === activeServiceId) ?? null,
    [activeServiceId],
  );

  const filteredDepts = useMemo(() => {
    const q = deptQuery.trim().toLowerCase();
    if (!q) return DISTRICT_DEPARTMENTS;
    return DISTRICT_DEPARTMENTS.filter(
      (d) =>
        d.taName.toLowerCase().includes(q) ||
        d.enName.toLowerCase().includes(q) ||
        d.taFocus.toLowerCase().includes(q) ||
        d.enFocus.toLowerCase().includes(q),
    );
  }, [deptQuery]);

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      <div className="sticky top-[62px] sm:top-[66px] z-20">
        <SectionTitlePill
          icon={LayoutGrid}
          title={
            language === 'ta'
              ? 'குடிமக்கள் சேவைகள் & அரசுத் துறைகள்'
              : 'Citizen Services & Departments'
          }
          rightSlot={
            <span className="text-[10.5px] sm:text-xs font-mono-tabular font-semibold text-[#F3D36B]">
              24 {language === 'ta' ? 'தளங்கள்' : 'Portals'}
            </span>
          }
        />
      </div>

      {/* Full-Height Scrollable 8x3 Animated "#" Hash Grid (24 Life-Stage Portals) */}
      <div className="w-full px-0.5 sm:px-2 pb-2">
        <AnimatedHashGrid embedded rows={8}>
          {CITIZEN_SERVICES_GRID.map((item) => {
            const Icon = SERVICE_ICONS[item.iconName];
            const tone = TONE_CLASSES[item.tone];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDeptQuery('');
                  onSelectService(item.id);
                }}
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
          })}
        </AnimatedHashGrid>
      </div>

      {/* Zero-Clutter Service & 11+ Departments Detail Drawer */}
      <DetailSheetModal
        isOpen={!!selectedService}
        language={language}
        title={
          selectedService
            ? language === 'ta'
              ? selectedService.taTitle
              : selectedService.enTitle
            : ''
        }
        subtitle={selectedService?.domain}
        onClose={() => onSelectService(null)}
        footer={
          selectedService && (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={selectedService.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/70 transition-colors"
              >
                <span>
                  {language === 'ta'
                    ? `${selectedService.domain} திறக்கவும்`
                    : `Open ${selectedService.domain}`}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#F3D36B]" />
              </a>
              <button
                type="button"
                onClick={() => onSelectService(null)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-[#0A2540] text-xs sm:text-sm font-semibold transition-colors"
              >
                {language === 'ta' ? 'மூடு' : 'Close'}
              </button>
            </div>
          )
        }
      >
        {selectedService && (
          <>
            <p className="text-sm text-slate-700 leading-relaxed">
              {language === 'ta'
                ? selectedService.taDesc
                : selectedService.enDesc}
            </p>

            {selectedService.isDepartmentsDirectory ? (
              <div className="space-y-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={deptQuery}
                    onChange={(e) => setDeptQuery(e.target.value)}
                    placeholder={
                      language === 'ta'
                        ? 'துறையைத் தேடுக (எ.கா. வேளாண்மை, TAHDCO, TN-SMART)...'
                        : 'Filter 12 departments (e.g., Agriculture, TAHDCO, TN-SMART)...'
                    }
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm text-[#0A2540] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {filteredDepts.map((dept) => (
                    <a
                      key={dept.id}
                      href={dept.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-3 p-3.5 hover:bg-slate-50 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0A2540]">
                          {language === 'ta' ? dept.taName : dept.enName}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          {language === 'ta' ? dept.taFocus : dept.enFocus}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#6B1D2F] shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {(language === 'ta'
                  ? selectedService.taChecklist
                  : selectedService.enChecklist) && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                    <h3 className="text-xs font-bold text-[#6B1D2F]">
                      {selectedService.isElectionGuide
                        ? language === 'ta'
                          ? 'தேர்தல் அலுவலர் & EVM-VVPAT வழிகாட்டி'
                          : 'Presiding/Polling Officer, EVM-VVPAT & Postal Ballot Guides'
                        : language === 'ta'
                          ? 'தேவையான ஆவணங்கள்'
                          : 'Required Documents & Details'}
                    </h3>
                    <ul className="space-y-2">
                      {(language === 'ta'
                        ? selectedService.taChecklist
                        : selectedService.enChecklist
                      )?.map((doc, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(language === 'ta'
                  ? selectedService.taSteps
                  : selectedService.enSteps) && (
                  <div className="rounded-xl bg-[#0A2540]/[0.04] border border-[#D4AF37]/45 p-4 space-y-2">
                    <h3 className="text-xs font-bold text-[#0A2540]">
                      {language === 'ta'
                        ? 'விண்ணப்பிக்கும் படிநிலைகள்'
                        : 'Step-by-Step Process'}
                    </h3>
                    <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {(language === 'ta'
                        ? selectedService.taSteps
                        : selectedService.enSteps
                      )?.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {selectedService.isElectionGuide && (
                  <a
                    href="https://dindigul.nic.in/election/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#6B1D2F]/10 border border-[#6B1D2F]/25 text-xs sm:text-sm font-semibold text-[#6B1D2F] hover:bg-[#6B1D2F]/15 transition-colors"
                  >
                    <span>
                      {language === 'ta'
                        ? 'திண்டுக்கல் மாவட்ட தேர்தல் பிரிவு (dindigul.nic.in/election)'
                        : 'Dindigul District Election Portal (dindigul.nic.in/election)'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                )}
              </>
            )}
          </>
        )}
      </DetailSheetModal>
    </div>
  );
};
