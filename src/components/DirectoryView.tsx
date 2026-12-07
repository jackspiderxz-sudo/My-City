import React, {useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  MapPin,
  Mic,
  MicOff,
  PhoneCall,
  Search,
  WifiOff,
  X,
} from 'lucide-react';
import {useVoiceSearch} from '../hooks/useVoiceSearch';
import {
  DINDIGUL_BLOCKS,
  DINDIGUL_TALUKS,
  EMERGENCY_CONTACTS,
  REVENUE_DIVISIONS,
  type Language,
} from '../data/dindigulData';

interface DirectoryViewProps {
  language: Language;
}

type DirectorySection = 'all' | 'divisions' | 'taluks' | 'blocks' | 'helplines';
type DivisionFilter =
  | 'all'
  | 'Dindigul Division'
  | 'Palani Division'
  | 'Kodaikanal Division';

const SECTION_TABS: {id: DirectorySection; ta: string; en: string}[] = [
  {id: 'all', ta: 'அனைத்தும்', en: 'All'},
  {id: 'divisions', ta: '3 கோட்டங்கள்', en: '3 Divisions'},
  {id: 'taluks', ta: '10 வட்டங்கள்', en: '10 Taluks'},
  {id: 'blocks', ta: '14 ஒன்றியங்கள்', en: '14 Blocks'},
  {id: 'helplines', ta: 'அவசர எண்கள்', en: 'Helplines'},
];

const DIVISION_TABS: {id: DivisionFilter; ta: string; en: string}[] = [
  {id: 'all', ta: 'அனைத்து கோட்டங்கள்', en: 'All Divisions'},
  {id: 'Dindigul Division', ta: 'திண்டுக்கல்', en: 'Dindigul'},
  {id: 'Palani Division', ta: 'பழனி', en: 'Palani'},
  {id: 'Kodaikanal Division', ta: 'கொடைக்கானல்', en: 'Kodaikanal'},
];

export const DirectoryView: React.FC<DirectoryViewProps> = ({language}) => {
  const [section, setSection] = useState<DirectorySection>('all');
  const [division, setDivision] = useState<DivisionFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const {
    isListening,
    feedback: voiceFeedback,
    toggleListening,
  } = useVoiceSearch(language, (transcript) => {
    setSearchQuery(transcript);
    setSection('all');
  });

  const q = searchQuery.trim().toLowerCase();

  const filteredDivisions = useMemo(() => {
    return REVENUE_DIVISIONS.filter((d) => {
      if (!q) return true;
      return (
        d.taName.toLowerCase().includes(q) ||
        d.enName.toLowerCase().includes(q) ||
        d.taNote.toLowerCase().includes(q) ||
        d.enNote.toLowerCase().includes(q) ||
        d.stdCode.includes(q)
      );
    });
  }, [q]);

  const filteredTaluks = useMemo(() => {
    return DINDIGUL_TALUKS.filter((t) => {
      if (division !== 'all' && t.enDivision !== division) return false;
      if (!q) return true;
      return (
        t.taName.toLowerCase().includes(q) ||
        t.enName.toLowerCase().includes(q) ||
        t.taDivision.toLowerCase().includes(q) ||
        t.enDivision.toLowerCase().includes(q) ||
        t.pinPrefix.includes(q) ||
        t.stdCode.includes(q)
      );
    });
  }, [division, q]);

  const filteredBlocks = useMemo(() => {
    return DINDIGUL_BLOCKS.filter((b) => {
      if (division !== 'all' && b.enDivision !== division) return false;
      if (!q) return true;
      return (
        b.taName.toLowerCase().includes(q) ||
        b.enName.toLowerCase().includes(q) ||
        b.taDivision.toLowerCase().includes(q) ||
        b.enDivision.toLowerCase().includes(q) ||
        b.pinCode.includes(q)
      );
    });
  }, [division, q]);

  const filteredHelplines = useMemo(() => {
    return EMERGENCY_CONTACTS.filter((c) => {
      if (!q) return true;
      return (
        c.taLabel.toLowerCase().includes(q) ||
        c.enLabel.toLowerCase().includes(q) ||
        c.taDesc.toLowerCase().includes(q) ||
        c.enDesc.toLowerCase().includes(q) ||
        c.number.includes(q)
      );
    });
  }, [q]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const showDivisions = section === 'all' || section === 'divisions';
  const showTaluks = section === 'all' || section === 'taluks';
  const showBlocks = section === 'all' || section === 'blocks';
  const showHelplines = section === 'all' || section === 'helplines';

  return (
    <div className="space-y-7">
      {/* Offline Directory Header + Unified Search */}
      <div className="glass-card rounded-2xl p-5 sm:p-7 border border-[#D4AF37]/50 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1D2F]">
              <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {language === 'ta'
                  ? '100% ஆஃப்லைன் மாவட்ட வழிகாட்டி · TN-57'
                  : '100% OFFLINE DISTRICT DIRECTORY · TN-57'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2540] mt-1.5">
              {language === 'ta'
                ? 'கோட்டங்கள், வட்டங்கள், ஒன்றியங்கள் & அவசர எண்கள்'
                : 'Divisions, Taluks, Blocks & Control Room Directory'}
            </h1>
            <p className="text-sm text-slate-600 mt-1.5 max-w-2xl leading-relaxed">
              {language === 'ta'
                ? 'திண்டுக்கல் மாவட்டத்தின் 3 வருவாய் கோட்டங்கள், 10 வட்டங்கள், 14 ஊராட்சி ஒன்றியங்கள் (306 ஊராட்சிகள்) மற்றும் அவசர கட்டுப்பாட்டு எண்களை இணையம் இல்லாமலும் உடனடியாகத் தேடலாம்.'
                : 'Built-in offline reference covering all 3 Revenue Divisions, 10 Taluks, 14 Panchayat Union Blocks (306 Panchayats), and 24x7 emergency control room numbers.'}
            </p>
          </div>

          <a
            href="https://dindigul.nic.in/directory/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0A2540] hover:bg-[#133863] text-white text-sm font-semibold border border-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {language === 'ta'
                ? 'அதிகாரிகள் பட்டியல் (NIC)'
                : 'Official NIC Directory'}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#F3D36B] shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Unified Offline Search Bar with Voice Search */}
        <div className="space-y-1.5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#0A2540]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isListening
                  ? language === 'ta'
                    ? 'குரல் கேட்கிறது (தமிழ்)...'
                    : 'Listening (English)...'
                  : language === 'ta'
                    ? 'கோட்டம், வட்டம், ஒன்றியம், PIN அல்லது அவசர எண் தேடுக...'
                    : 'Search divisions, taluks, blocks, PIN codes, or helplines...'
              }
              aria-label={
                language === 'ta'
                  ? 'ஆஃப்லைன் மாவட்ட வழிகாட்டியில் தேடுக'
                  : 'Search offline district directory'
              }
              className={`w-full min-h-[46px] pl-10 pr-20 py-2 rounded-xl bg-white border text-sm text-[#0A2540] placeholder:text-slate-500 focus:outline-none focus:border-[#0A2540] focus:ring-2 focus:ring-[#D4AF37]/60 ${
                isListening
                  ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]'
                  : 'border-slate-300'
              }`}
            />

            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={language === 'ta' ? 'தேடலை அழி' : 'Clear search'}
                  className="min-h-[36px] min-w-[34px] flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0A2540] hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={toggleListening}
                aria-pressed={isListening}
                aria-label={
                  language === 'ta' ? 'தமிழ் குரல் தேடல்' : 'Voice search'
                }
                className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border transition-all ${
                  isListening
                    ? 'bg-[#6B1D2F] text-[#F3D36B] border-[#D4AF37] animate-pulse'
                    : 'bg-[#0A2540] hover:bg-[#133863] text-[#F3D36B] border-[#D4AF37]/70'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Mic className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {(isListening || voiceFeedback) && (
            <p
              role="status"
              aria-live="polite"
              className="text-[11px] font-semibold text-[#6B1D2F] px-1"
            >
              {isListening
                ? language === 'ta'
                  ? 'மைக்ரோஃபோன் செயலில் உள்ளது — வட்டம் அல்லது உதவி எண்ணைச் சொல்லவும்...'
                  : 'Microphone active — speak a taluk, block, or helpline...'
                : voiceFeedback}
            </p>
          )}
        </div>
      </div>

      {/* Section Switcher Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {SECTION_TABS.map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                active
                  ? 'bg-[#D4AF37] text-[#0A2540] shadow-sm'
                  : 'bg-white/10 text-slate-100 border border-white/15 hover:bg-white/20'
              }`}
            >
              {language === 'ta' ? tab.ta : tab.en}
            </button>
          );
        })}
      </div>

      {/* 3 Revenue Divisions */}
      {showDivisions && (
        <section aria-labelledby="divisions-heading" className="space-y-4">
          <h2
            id="divisions-heading"
            className="font-display text-lg font-bold text-white"
          >
            {language === 'ta'
              ? 'வருவாய் கோட்டங்கள் (3 Revenue Divisions)'
              : 'Revenue Divisions (3 Divisions)'}
          </h2>

          {filteredDivisions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredDivisions.map((div) => (
                <div
                  key={div.id}
                  className="glass-card rounded-2xl p-5 border border-[#D4AF37]/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#6B1D2F]">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{language === 'ta' ? div.taHq : div.enHq}</span>
                      </span>
                      <span className="font-mono-tabular font-semibold text-[#0A2540]">
                        STD {div.stdCode}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0A2540] mt-2">
                      {language === 'ta' ? div.taName : div.enName}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {language === 'ta' ? div.taNote : div.enNote}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-[#0A2540] font-mono-tabular">
                    <span>
                      {div.talukCount}{' '}
                      {language === 'ta' ? 'வட்டங்கள்' : 'Taluks'}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span>
                      {div.blockCount}{' '}
                      {language === 'ta' ? 'ஒன்றியங்கள்' : 'Blocks'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6 text-center text-sm text-slate-500">
              {language === 'ta'
                ? 'பொருந்தும் வருவாய் கோட்டங்கள் இல்லை.'
                : 'No matching revenue divisions found.'}
            </div>
          )}
        </section>
      )}

      {/* 10 Taluks Table */}
      {showTaluks && (
        <section
          aria-labelledby="taluks-heading"
          className="glass-card rounded-2xl overflow-hidden"
        >
          <div className="p-5 sm:p-6 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2
                id="taluks-heading"
                className="font-display text-lg font-bold text-[#0A2540]"
              >
                {language === 'ta'
                  ? 'திண்டுக்கல் மாவட்ட வட்டங்கள் (10 Taluks)'
                  : 'Dindigul District Taluks (10 Taluks)'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'ta'
                  ? 'வருவாய் கோட்டம், அஞ்சல் குறியீடு மற்றும் STD எண்'
                  : 'Revenue division, postal PIN prefix, and STD code'}
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-bold text-[#6B1D2F]">
              {filteredTaluks.length} / {DINDIGUL_TALUKS.length}
            </span>
          </div>

          <div className="px-5 sm:px-6 py-3 bg-slate-100/70 border-b border-slate-200/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {DIVISION_TABS.map((tab) => {
              const active = division === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDivision(tab.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#0A2540] text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:text-[#0A2540]'
                  }`}
                >
                  {language === 'ta' ? tab.ta : tab.en}
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11.5px] font-semibold text-slate-500 bg-slate-50/70">
                  <th className="py-3.5 px-5 sm:px-6">
                    {language === 'ta' ? 'வட்டம் (Taluk)' : 'Taluk'}
                  </th>
                  <th className="py-3.5 px-4">
                    {language === 'ta' ? 'வருவாய் கோட்டம்' : 'Revenue Division'}
                  </th>
                  <th className="py-3.5 px-4">PIN</th>
                  <th className="py-3.5 px-5 sm:px-6 text-right">STD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-sm">
                {filteredTaluks.map((taluk) => (
                  <tr
                    key={taluk.id}
                    className="hover:bg-white/80 transition-colors"
                  >
                    <td className="py-3.5 px-5 sm:px-6">
                      <div className="font-semibold text-[#0A2540]">
                        {language === 'ta' ? taluk.taName : taluk.enName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {language === 'ta' ? taluk.enName : taluk.taName}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs sm:text-sm text-slate-700">
                      {language === 'ta' ? taluk.taDivision : taluk.enDivision}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs sm:text-sm font-medium text-slate-800">
                      {taluk.pinPrefix}
                    </td>
                    <td className="py-3.5 px-5 sm:px-6 text-right font-mono-tabular text-xs sm:text-sm text-slate-600">
                      {taluk.stdCode}
                    </td>
                  </tr>
                ))}
                {filteredTaluks.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-8 px-6 text-center text-sm text-slate-500"
                    >
                      {language === 'ta'
                        ? 'பொருந்தும் வட்டங்கள் எதுவும் இல்லை.'
                        : 'No matching taluks found.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 14 Panchayat Union Blocks */}
      {showBlocks && (
        <section aria-labelledby="blocks-heading" className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2
                id="blocks-heading"
                className="font-display text-lg font-bold text-white"
              >
                {language === 'ta'
                  ? 'ஊராட்சி ஒன்றியங்கள் (14 Blocks · 306 ஊராட்சிகள்)'
                  : 'Panchayat Union Blocks (14 Blocks · 306 Panchayats)'}
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                {language === 'ta'
                  ? 'திண்டுக்கல் மாவட்டத்தின் அனைத்து ஊரக வளர்ச்சி ஒன்றியங்கள்'
                  : 'Complete offline roster of rural development blocks across Dindigul'}
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-bold text-[#F3D36B] shrink-0">
              {filteredBlocks.length} / {DINDIGUL_BLOCKS.length}
            </span>
          </div>

          {filteredBlocks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredBlocks.map((block) => (
                <div
                  key={block.id}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#0A2540] text-[#F3D36B] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-[#0A2540] truncate">
                        {language === 'ta' ? block.taName : block.enName}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {language === 'ta' ? block.taDivision : block.enDivision}
                      </div>
                      <div className="mt-1 text-[11px] font-mono-tabular text-slate-600">
                        PIN {block.pinCode}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 pl-2 border-l border-slate-200">
                    <div className="font-mono-tabular text-base font-bold text-[#6B1D2F]">
                      {block.panchayats}
                    </div>
                    <div className="text-[10.5px] text-slate-500">
                      {language === 'ta' ? 'ஊராட்சிகள்' : 'Panchayats'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6 text-center text-sm text-slate-500">
              {language === 'ta'
                ? 'பொருந்தும் ஊராட்சி ஒன்றியங்கள் இல்லை.'
                : 'No matching blocks found.'}
            </div>
          )}
        </section>
      )}

      {/* Key Emergency & Control Room Helplines */}
      {showHelplines && (
        <section aria-labelledby="helplines-heading" className="space-y-4">
          <h2
            id="helplines-heading"
            className="font-display text-lg font-bold text-white"
          >
            {language === 'ta'
              ? 'அவசர உதவி & கட்டுப்பாட்டு அறை எண்கள் (24x7)'
              : 'Emergency & Control Room Helplines (24x7)'}
          </h2>

          {filteredHelplines.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredHelplines.map((contact) => (
                <div
                  key={contact.id}
                  className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono-tabular text-2xl font-bold text-[#6B1D2F]">
                      {contact.number}
                    </div>
                    <div className="text-sm font-bold text-[#0A2540] mt-1">
                      {language === 'ta' ? contact.taLabel : contact.enLabel}
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {language === 'ta' ? contact.taDesc : contact.enDesc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-slate-200/80">
                    <a
                      href={`tel:${contact.number}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl bg-[#6B1D2F] hover:bg-[#7F2237] text-white text-xs font-semibold border border-[#D4AF37]/40 transition-colors whitespace-nowrap"
                    >
                      <PhoneCall
                        className="w-3.5 h-3.5 text-[#F3D36B]"
                        aria-hidden="true"
                      />
                      <span>
                        {language === 'ta' ? 'அழைக்கவும்' : 'Call Now'}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(contact.id, contact.number)}
                      aria-label={
                        language === 'ta'
                          ? `${contact.number} நகலெடு`
                          : `Copy ${contact.number}`
                      }
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-100 hover:text-[#0A2540] transition-colors"
                    >
                      {copiedId === contact.id ? (
                        <Check className="w-4 h-4 text-emerald-700" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6 text-center text-sm text-slate-500">
              {language === 'ta'
                ? 'பொருந்தும் அவசர உதவி எண்கள் இல்லை.'
                : 'No matching helplines found.'}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
