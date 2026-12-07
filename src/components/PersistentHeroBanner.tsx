import React from 'react';
import {
  KODAIKANAL_HERO_IMAGE,
  type Language,
} from '../data/superAppData';
import {SafeImage} from './SafeImage';

interface PersistentHeroBannerProps {
  language: Language;
  compact?: boolean;
}

export const PersistentHeroBanner: React.FC<PersistentHeroBannerProps> = ({
  language,
  compact = false,
}) => {
  return (
    <section
      aria-label={
        language === 'ta' ? 'திண்டுக்கல்லிற்கு நல்வரவு' : 'Welcome to Dindigul'
      }
      className="w-full shrink-0"
    >
      <div
        className={`gold-shimmer-frame relative w-full rounded-2xl overflow-hidden ${
          compact
            ? 'h-[176px] sm:h-[208px] lg:h-[226px]'
            : 'h-[188px] sm:h-[220px] lg:h-[242px]'
        }`}
      >
        <SafeImage
          src={KODAIKANAL_HERO_IMAGE}
          alt={
            language === 'ta'
              ? 'கொடைக்கானல் ஏரி மற்றும் பனி சூழ்ந்த மலைகள்'
              : 'Scenic Kodaikanal misty lake and emerald hills'
          }
          fallbackTitle={
            language === 'ta'
              ? 'திண்டுக்கல்லிற்கு நல்வரவு'
              : 'Welcome to Dindigul'
          }
          className="w-full h-full object-cover object-center"
        />

        {/* Top-Right Corner ONLY: Pure Floating Text Directly Over Scenery (No Box or Border) */}
        <div className="absolute top-3 right-3.5 sm:top-4 sm:right-5 z-30 max-w-[calc(100%-28px)] flex flex-col items-end text-right pointer-events-none">
          <div className="font-display text-[11.5px] sm:text-[13.5px] lg:text-[14.5px] font-medium text-[#F5E6C4] leading-snug hero-float-text-shadow">
            {language === 'ta'
              ? 'திருமதி. துர்காமூர்த்தி, இ.ஆ.ப.'
              : 'Tmt. Durgamoorthi, IAS'}
          </div>
          <div className="font-display text-[11px] sm:text-[13px] lg:text-[14px] font-bold text-[#F5D061] leading-snug mt-0.5 tracking-wide hero-district-text-shadow">
            {language === 'ta' ? 'திண்டுக்கல் மாவட்டம்' : 'Dindigul District'}
          </div>
        </div>
      </div>
    </section>
  );
};
