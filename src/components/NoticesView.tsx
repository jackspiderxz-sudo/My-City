import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckSquare,
  FileText,
  Newspaper,
  RotateCcw,
  Square,
} from 'lucide-react';
import {
  APPLICATION_CHECKLIST,
  FEATURED_NOTICES,
  PORTAL_SERVICES,
  type Language,
  type NoticeHighlightCategory,
} from '../data/dindigulData';
import {ServiceCard} from './ServiceCard';

interface NoticesViewProps {
  language: Language;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

const CHECKLIST_STORAGE_KEY = 'dindigul_doc_checklist_v1';

const NOTICE_TABS: {id: NoticeHighlightCategory; ta: string; en: string}[] = [
  {id: 'all', ta: 'அனைத்தும்', en: 'All Bulletins'},
  {id: 'recruitment', ta: 'வேலைவாய்ப்புகள்', en: 'Recruitments'},
  {id: 'tenders', ta: 'டெண்டர்கள்', en: 'Tenders'},
  {id: 'press', ta: 'செய்தி வெளியீடுகள்', en: 'Press Releases'},
];

export const NoticesView: React.FC<NoticesViewProps> = ({
  language,
  bookmarks,
  onToggleBookmark,
}) => {
  const [noticeTab, setNoticeTab] = useState<NoticeHighlightCategory>('all');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  const filteredHighlights = useMemo(() => {
    if (noticeTab === 'all') return FEATURED_NOTICES;
    return FEATURED_NOTICES.filter((item) => item.category === noticeTab);
  }, [noticeTab]);

  const noticeServices = PORTAL_SERVICES.filter((s) => s.category === 'notices');

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="space-y-7">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-5 sm:p-7 border border-[#D4AF37]/50">
        <div className="text-xs font-semibold text-[#6B1D2F]">
          {language === 'ta'
            ? 'வேலைவாய்ப்பு & அதிகாரப்பூர்வ அறிவிப்புகள் · dindigul.nic.in'
            : 'JOBS, TENDERS & PRESS RELEASES · dindigul.nic.in'}
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0A2540] mt-1.5 text-balance">
          {language === 'ta'
            ? 'திண்டுக்கல் மாவட்ட வேலைவாய்ப்புகள் & அறிவிப்புகள்'
            : 'Dindigul District Jobs, Tenders & Bulletins'}
        </h1>
        <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
          {language === 'ta'
            ? 'மாவட்ட நலவாழ்வுச் சங்கம் (DHS), ஊராட்சி செயலர், சமூக நலத்துறை காலிப்பணியிடங்கள், டெண்டர்கள் மற்றும் “உங்களைத் தேடி உங்கள் ஊரில்” முகாம் செய்தி வெளியீடுகளை நேரடியாகப் பார்க்கவும்.'
            : 'Direct access to Dindigul District Health Society, Panchayat Secretary, and Social Welfare vacancies, active tenders, and “Ungalai Thedi Ungal Ooril” press releases.'}
        </p>
      </div>

      {/* Highlighted Recruitments, Tenders & Press Releases */}
      <section aria-labelledby="featured-notices-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2
              id="featured-notices-heading"
              className="font-display text-lg sm:text-xl font-bold text-white"
            >
              {language === 'ta'
                ? 'முக்கிய வேலைவாய்ப்பு & முகாம் அறிவிப்புகள்'
                : 'Highlighted Recruitments, Tenders & Press Briefs'}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              {language === 'ta'
                ? 'அனைத்து அட்டைகளும் dindigul.nic.in அதிகாரப்பூர்வ பிரிவிற்குச் செல்லும்'
                : 'Every card links directly to its live category on dindigul.nic.in'}
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {NOTICE_TABS.map((tab) => {
            const active = noticeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setNoticeTab(tab.id)}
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHighlights.map((item) => {
            const Icon =
              item.category === 'recruitment'
                ? Briefcase
                : item.category === 'tenders'
                  ? FileText
                  : Newspaper;

            return (
              <article
                key={item.id}
                className="glass-card rounded-2xl p-5 flex flex-col justify-between border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-[#6B1D2F] min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#0A2540] text-[#F3D36B] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="truncate">
                        {language === 'ta' ? item.taDept : item.enDept}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-[15px] font-bold text-[#0A2540] leading-snug">
                    {language === 'ta' ? item.taTitle : item.enTitle}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {language === 'ta' ? item.taSummary : item.enSummary}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-slate-500">
                    {language === 'ta' ? item.taStatus : item.enStatus}
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-tabular">dindigul.nic.in</span>
                  </span>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-lg bg-[#0A2540] hover:bg-[#133863] text-white text-xs font-semibold border border-[#D4AF37]/50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {language === 'ta' ? 'அறிவிப்பு காண்க' : 'View Live'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F3D36B]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* All 4 Live NIC Notice Portals */}
      <section aria-labelledby="all-notice-portals-heading" className="space-y-4">
        <h2
          id="all-notice-portals-heading"
          className="font-display text-lg font-bold text-white"
        >
          {language === 'ta'
            ? 'அனைத்து NIC அறிவிப்புப் பிரிவுகள்'
            : 'All Official NIC Notice Categories'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {noticeServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              language={language}
              isBookmarked={bookmarks.includes(service.id)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* Offline Persisted Document Checklist */}
      <section className="glass-card rounded-2xl p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/80">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0A2540]">
              {language === 'ta'
                ? 'விண்ணப்ப ஆவணங்கள் சரிபார்ப்புப் பட்டியல்'
                : 'Application Document Readiness Checklist'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {language === 'ta'
                ? 'மாவட்ட அரசு வேலைவாய்ப்பு அல்லது இ-சேவை விண்ணப்பிப்பதற்கு முன் தயாராக வைத்திருக்க வேண்டியவை'
                : 'Keep these standard documents ready before applying to district vacancies or e-Sevai schemes'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-xs font-bold text-[#0A2540]">
              {checkedIds.length} / {APPLICATION_CHECKLIST.length}
            </span>
            {checkedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedIds([])}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:text-[#0A2540] hover:bg-slate-100 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{language === 'ta' ? 'மீட்டமை' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>

        <ul className="divide-y divide-slate-200/70 mt-2">
          {APPLICATION_CHECKLIST.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  aria-pressed={isChecked}
                  className="w-full min-h-[52px] py-3 flex items-center gap-3.5 text-left hover:bg-slate-100/60 rounded-xl px-2 -mx-2 transition-colors"
                >
                  {isChecked ? (
                    <CheckSquare
                      className="w-5 h-5 text-[#6B1D2F] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square
                      className="w-5 h-5 text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`text-sm transition-colors ${
                      isChecked
                        ? 'text-slate-400 line-through'
                        : 'text-slate-800 font-medium'
                    }`}
                  >
                    {language === 'ta' ? item.taLabel : item.enLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
