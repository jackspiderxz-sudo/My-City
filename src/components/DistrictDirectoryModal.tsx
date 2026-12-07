import React, {useEffect, useState} from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Check,
  Cpu,
  MapPin,
  MessageCircle,
  Network,
  ScrollText,
  Share2,
  Users,
} from 'lucide-react';
import {
  DINDIGUL_BLOCKS,
  DINDIGUL_TALUKS,
  REVENUE_DIVISIONS,
} from '../data/dindigulData';
import {
  ADMIN_UNITS_SUMMARY,
  ASSEMBLY_CONSTITUENCIES,
  AT_A_GLANCE_METRICS,
  NEIGHBORING_BOUNDARIES,
  STATISTICAL_HANDBOOKS,
  type Language,
} from '../data/superAppData';
import {getWhatsAppShareUrl} from '../utils/shareApp';
import {DemoQRCode} from './DemoQRCode';
import {DetailSheetModal} from './DetailSheetModal';

export type DistrictDirectorySection =
  | 'overview'
  | 'units'
  | 'constituencies'
  | 'map'
  | 'handbooks'
  | 'jkrd';

interface DistrictDirectoryModalProps {
  isOpen: boolean;
  initialSection?: DistrictDirectorySection;
  language: Language;
  shareFeedback: string | null;
  onShareApp: () => void;
  onClose: () => void;
}

const DIRECTORY_SECTIONS: {
  id: DistrictDirectorySection;
  ta: string;
  en: string;
  icon: React.ComponentType<{className?: string}>;
}[] = [
  {id: 'overview', ta: 'வரலாறு & பார்வை', en: 'History & Stats', icon: ScrollText},
  {id: 'units', ta: 'நிர்வாக அலகுகள்', en: 'Admin Units', icon: Network},
  {id: 'constituencies', ta: 'தொகுதிகள்', en: 'Constituencies', icon: Users},
  {id: 'map', ta: 'வரைபடம்', en: 'District Map', icon: MapPin},
  {id: 'handbooks', ta: 'கையேடுகள்', en: 'Handbooks', icon: BookOpen},
  {id: 'jkrd', ta: 'JK RD Labs', en: 'JK RD Labs', icon: Cpu},
];

export const DistrictDirectoryModal: React.FC<DistrictDirectoryModalProps> = ({
  isOpen,
  initialSection = 'overview',
  language,
  shareFeedback,
  onShareApp,
  onClose,
}) => {
  const [section, setSection] =
    useState<DistrictDirectorySection>(initialSection);
  const [unitTab, setUnitTab] = useState<'divisions' | 'taluks' | 'blocks'>(
    'taluks',
  );

  useEffect(() => {
    if (isOpen) {
      setSection(initialSection);
    }
  }, [isOpen, initialSection]);

  const whatsappUrl = getWhatsAppShareUrl(language);

  return (
    <DetailSheetModal
      isOpen={isOpen}
      language={language}
      title={
        language === 'ta'
          ? 'திண்டுக்கல் மாவட்ட விவரம் (TN-57)'
          : 'Dindigul District Directory (TN-57)'
      }
      subtitle={
        language === 'ta'
          ? '15.09.1985 முதல் வரலாறு, புள்ளிவிவரம், வரைபடம் & JK RD Labs'
          : 'Complete District Profile · Est. 15.09.1985 · dindigul.nic.in'
      }
      onClose={onClose}
      footer={
        <div className="flex flex-col sm:flex-row gap-2.5">
          <a
            href="https://dindigul.nic.in/about-district/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/70 transition-colors"
          >
            <span>
              {language === 'ta'
                ? 'dindigul.nic.in மாவட்ட விவரம்'
                : 'Open Official Profile on dindigul.nic.in'}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#F3D36B]" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-[#0A2540] text-xs sm:text-sm font-semibold transition-colors"
          >
            {language === 'ta' ? 'மூடு' : 'Close'}
          </button>
        </div>
      }
    >
      {/* Executive Section Switcher */}
      <div
        role="tablist"
        aria-label={
          language === 'ta' ? 'மாவட்ட விவரப் பிரிவுகள்' : 'District Profile Sections'
        }
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1"
      >
        {DIRECTORY_SECTIONS.map((tab) => {
          const Icon = tab.icon;
          const isActive = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSection(tab.id)}
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition-all ${
                isActive
                  ? 'bg-[#0A2540] text-[#F3D36B] border-[#D4AF37]'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{language === 'ta' ? tab.ta : tab.en}</span>
            </button>
          );
        })}
      </div>

      {/* 1. HISTORY & AT A GLANCE */}
      {section === 'overview' && (
        <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
          <div className="rounded-xl bg-[#0A2540]/[0.05] border border-[#D4AF37]/50 p-4">
            <div className="text-xs font-bold text-[#6B1D2F]">
              {language === 'ta'
                ? 'மாவட்டம் உருவாக்கப்பட்ட நாள்'
                : 'District Formation'}
            </div>
            <div className="font-display text-lg font-bold text-[#0A2540] mt-0.5 font-mono-tabular">
              15.09.1985
            </div>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              {language === 'ta'
                ? 'மதுரை மாவட்டத்திலிருந்து பிரிக்கப்பட்டு 15 செப்டம்பர் 1985 அன்று திண்டுக்கல் தனி மாவட்டமாக உருவாப்பட்டது. 1605-ஆம் ஆண்டு நாயக்க மன்னர் கட்டிய மலைக்கோட்டை, பூட்டுத் தொழில், தோல் பதனிடுதல், கொடைக்கானல் மலைவாசஸ்தலம் மற்றும் பழனி அருள்மிகு தண்டாயுதபாணி திருக்கோயில் இம்மாவட்டத்தின் புகழ்பெற்ற அடையாளங்கள்.'
                : 'Carved out from the composite Madurai District on 15 September 1985. Famed for the 1605 Dindigul Rock Fort, GI-tagged Lockcraft, Tannery, Kodaikanal hill station, and Arulmigu Dhandayuthapani Swamy Temple in Palani.'}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A2540]">
              <BarChart3 className="w-3.5 h-3.5 text-[#6B1D2F]" />
              <span>
                {language === 'ta'
                  ? 'திண்டுக்கல் ஒரு பார்வை (At a Glance)'
                  : 'Dindigul At a Glance'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {AT_A_GLANCE_METRICS.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="text-[11px] font-medium text-slate-600">
                    {language === 'ta' ? m.taLabel : m.enLabel}
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-[#0A2540] font-mono-tabular mt-0.5">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-3.5 space-y-1">
            <div className="text-xs font-bold text-[#0A2540]">
              {language === 'ta'
                ? 'முதல் & தற்போதைய மாவட்ட ஆட்சியர்கள்'
                : 'First & Current District Collectors'}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-[#6B1D2F]">
              {language === 'ta'
                ? 'தற்போதைய ஆட்சியர்: திருமதி. துர்காமூர்த்தி, இ.ஆ.ப.'
                : 'Current Collector: Tmt. Durgamoorthi, IAS'}
            </div>
            <div className="text-xs text-slate-600">
              {language === 'ta'
                ? 'முதல் ஆட்சியர்: திரு. எம். மாதவன் நம்பியார், இ.ஆ.ப. (1985)'
                : 'First Collector: Thiru. M. Madhavan Nambiar, IAS (1985)'}
            </div>
            <a
              href="https://dindigul.nic.in/about-district/list-of-collectors/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0A2540] hover:underline pt-1"
            >
              <span>
                {language === 'ta'
                  ? 'முழு ஆட்சியர்கள் பட்டியல் (dindigul.nic.in)'
                  : 'Complete List of Collectors on dindigul.nic.in'}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-xl bg-[#0A2540]/[0.04] border border-[#D4AF37]/45 p-3.5 text-xs text-slate-700 leading-relaxed">
            {language === 'ta'
              ? 'GI அடையாளங்கள் & பொருளாதாரம்: திண்டுக்கல் பூட்டு, கொடைக்கானல் மலைப்பூண்டு, சிறுமலை மலைவாழை, பழனி பஞ்சாமிர்தம், ஒட்டன்சத்திரம் காய்கறிச் சந்தை & நத்தம் மாம்பழம்.'
              : 'GI Tags & Economy: Dindigul Locks, Kodaikanal Malai Poondu (Garlic), Sirumalai Hill Banana, Palani Panchamirtham, Tannery, Spinning Mills & Oddanchatram Vegetable Market.'}
          </div>
        </div>
      )}

      {/* 2. ADMIN UNITS (3 Divisions, 10 Taluks, 14 Blocks, 306 Panchayats) */}
      {section === 'units' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {ADMIN_UNITS_SUMMARY.map((u) => (
              <div
                key={u.en}
                className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center"
              >
                <div className="font-display text-lg font-bold text-[#6B1D2F] font-mono-tabular">
                  {u.count}
                </div>
                <div className="text-[11px] font-medium text-slate-700 leading-tight mt-0.5">
                  {language === 'ta' ? u.ta : u.en}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100">
            {(
              [
                {id: 'divisions', ta: '3 கோட்டங்கள்', en: '3 Divisions'},
                {id: 'taluks', ta: '10 வட்டங்கள்', en: '10 Taluks'},
                {id: 'blocks', ta: '14 ஒன்றியங்கள்', en: '14 Blocks'},
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setUnitTab(t.id)}
                className={`flex-1 min-h-[36px] rounded-lg text-xs font-bold transition-colors ${
                  unitTab === t.id
                    ? 'bg-[#0A2540] text-[#F3D36B]'
                    : 'text-slate-600 hover:text-[#0A2540]'
                }`}
              >
                {language === 'ta' ? t.ta : t.en}
              </button>
            ))}
          </div>

          {unitTab === 'divisions' && (
            <div className="space-y-2.5">
              {REVENUE_DIVISIONS.map((div) => (
                <div
                  key={div.id}
                  className="rounded-xl border border-slate-200 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0A2540]">
                      {language === 'ta' ? div.taName : div.enName}
                    </span>
                    <span className="text-xs font-mono-tabular font-semibold text-[#6B1D2F]">
                      STD {div.stdCode}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    {language === 'ta' ? div.taNote : div.enNote}
                  </p>
                </div>
              ))}
            </div>
          )}

          {unitTab === 'taluks' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DINDIGUL_TALUKS.map((t, idx) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0A2540] truncate">
                      {idx + 1}. {language === 'ta' ? t.taName : t.enName}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {language === 'ta' ? t.taDivision : t.enDivision}
                    </div>
                  </div>
                  <div className="text-right font-mono-tabular text-[11px] text-slate-600 shrink-0">
                    <div>PIN {t.pinPrefix}</div>
                    <div>STD {t.stdCode}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {unitTab === 'blocks' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DINDIGUL_BLOCKS.map((b, idx) => (
                <div
                  key={b.id}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0A2540] truncate">
                      {idx + 1}. {language === 'ta' ? b.taName : b.enName}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {language === 'ta' ? b.taDivision : b.enDivision}
                    </div>
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-[#6B1D2F] shrink-0">
                    {b.panchayats} {language === 'ta' ? 'ஊராட்சி' : 'VP'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. CONSTITUENCIES */}
      {section === 'constituencies' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#0A2540] text-white p-4 border border-[#D4AF37]/60">
            <div className="text-[11px] font-bold text-[#F3D36B]">
              {language === 'ta'
                ? '1 நாடாளுமன்றத் தொகுதி (Lok Sabha)'
                : '1 Parliamentary Constituency (Lok Sabha)'}
            </div>
            <div className="font-display text-base font-bold mt-1">
              {language === 'ta'
                ? '22. திண்டுக்கல் நாடாளுமன்றத் தொகுதி'
                : '22. Dindigul Parliamentary Constituency'}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold text-[#6B1D2F]">
              {language === 'ta'
                ? '7 சட்டமன்றத் தொகுதிகள் (Assembly Constituencies)'
                : '7 Assembly Constituencies'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ASSEMBLY_CONSTITUENCIES.map((c) => (
                <div
                  key={c.no}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 flex items-center justify-between"
                >
                  <span className="text-xs sm:text-sm font-bold text-[#0A2540]">
                    {language === 'ta' ? c.ta : c.en}
                  </span>
                  <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                    AC-{c.no}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <a
            href="https://dindigul.nic.in/constituencies/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A2540] hover:underline"
          >
            <span>
              {language === 'ta'
                ? 'மக்கள் பிரதிநிதிகள் அதிகாரப்பூர்வ விவரம் (dindigul.nic.in)'
                : 'View Elected Representatives on dindigul.nic.in'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* 4. DISTRICT MAP & BOUNDARIES */}
      {section === 'map' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#0A2540] text-white p-4 border border-[#D4AF37]/50">
            <svg
              viewBox="0 0 360 200"
              className="w-full h-auto"
              role="img"
              aria-label={
                language === 'ta'
                  ? 'திண்டுக்கல் மாவட்ட எல்லை வரைபடம்'
                  : 'Dindigul District Boundary Overview Map'
              }
            >
              <rect x="0" y="0" width="360" height="200" rx="12" fill="#07192D" />
              <path
                d="M95 62 L175 40 L255 58 L272 115 L220 155 L145 158 L84 132 Z"
                fill="#133863"
                stroke="#D4AF37"
                strokeWidth="2"
              />
              <circle cx="185" cy="96" r="5" fill="#D4AF37" />
              <text
                x="194"
                y="100"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="700"
              >
                Dindigul HQ
              </text>
              <circle cx="122" cy="84" r="4" fill="#F3D36B" />
              <text x="104" y="76" fill="#E2E8F0" fontSize="9.5">
                Palani
              </text>
              <circle cx="105" cy="128" r="4" fill="#34D399" />
              <text x="90" y="143" fill="#A7F3D0" fontSize="9.5">
                Kodaikanal
              </text>
              <circle cx="235" cy="112" r="3.5" fill="#F3D36B" />
              <text x="218" y="128" fill="#E2E8F0" fontSize="9">
                Natham
              </text>
              <text
                x="180"
                y="22"
                textAnchor="middle"
                fill="#F3D36B"
                fontSize="10"
                fontWeight="600"
              >
                N · Karur &amp; Erode
              </text>
              <text
                x="180"
                y="186"
                textAnchor="middle"
                fill="#F3D36B"
                fontSize="10"
                fontWeight="600"
              >
                S · Madurai &amp; Theni
              </text>
              <text
                x="316"
                y="104"
                textAnchor="middle"
                fill="#F3D36B"
                fontSize="9.5"
                fontWeight="600"
              >
                E · Trichy
              </text>
              <text
                x="42"
                y="104"
                textAnchor="middle"
                fill="#F3D36B"
                fontSize="9.5"
                fontWeight="600"
              >
                W · Kerala
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {NEIGHBORING_BOUNDARIES.map((b) => (
              <div
                key={b.dirEn}
                className="rounded-xl border border-slate-200 p-3"
              >
                <div className="text-[11px] font-bold text-[#6B1D2F]">
                  {language === 'ta' ? b.dirTa : b.dirEn}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#0A2540] mt-0.5">
                  {language === 'ta' ? b.ta : b.en}
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://dindigul.nic.in/map-of-district/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A2540] hover:underline"
          >
            <span>
              {language === 'ta'
                ? 'அதிகாரப்பூர்வ மாவட்ட வரைபடம் (dindigul.nic.in)'
                : 'Open Official District Map on dindigul.nic.in'}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* 5. STATISTICAL HANDBOOKS */}
      {section === 'handbooks' && (
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-slate-600">
            {language === 'ta'
              ? 'திண்டுக்கல் மாவட்ட புள்ளிவிவரக் கையேடுகள் (2018–2022) மற்றும் வேளாண்மை மானிய வழிகாட்டி ஆவணங்கள்:'
              : 'Access Dindigul District Statistical Handbooks (2018–2022) and official Agricultural Subsidy documentation:'}
          </p>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {STATISTICAL_HANDBOOKS.map((doc) => (
              <a
                key={doc.year}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono-tabular font-bold text-[#6B1D2F]">
                    {doc.year}
                  </div>
                  <div className="text-sm font-semibold text-[#0A2540] mt-0.5">
                    {language === 'ta' ? doc.ta : doc.en}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#0A2540] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 6. JK RD INNOVATIONS / JK LABS TN-57 */}
      {section === 'jkrd' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-[#0A2540]/[0.05] border border-[#D4AF37]/60 p-4">
            <div className="text-xs font-bold text-[#6B1D2F]">
              JK RD INNOVATIONS · JK Labs TN-57, Dindigul
            </div>
            <p className="text-sm font-semibold text-[#0A2540] mt-1 leading-relaxed">
              {language === 'ta'
                ? 'திண்டுக்கல் மாவட்ட பொதுமக்களுக்கான இலவச டிஜிட்டல் குடிமக்கள் முயற்சி — கருத்தாக்கம் மற்றும் உருவாக்கம்: JK RD INNOVATIONS (JK Labs TN-57), திண்டுக்கல் | தரவு ஆதாரம்: dindigul.nic.in'
                : 'Pro-Bono Digital Citizen Initiative conceptualized & engineered by JK RD INNOVATIONS (JK Labs TN-57), Dindigul | Official Data Source: dindigul.nic.in'}
            </p>
          </div>

          <DemoQRCode language={language} />

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={onShareApp}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/60 transition-colors"
            >
              {shareFeedback ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Share2 className="w-4 h-4 text-[#F3D36B]" />
              )}
              <span>
                {shareFeedback ||
                  (language === 'ta' ? 'ஆப்-ஐப் பகிர்க' : 'Share App')}
              </span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] text-white text-xs sm:text-sm font-semibold border border-[#D4AF37]/45 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#F3D36B]" />
              <span>
                {language === 'ta' ? 'WhatsApp பகிர்வு' : 'Share on WhatsApp'}
              </span>
            </a>
          </div>
        </div>
      )}
    </DetailSheetModal>
  );
};
