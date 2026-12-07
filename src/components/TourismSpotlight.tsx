import React from 'react';
import {ArrowUpRight, Compass} from 'lucide-react';
import {TOURISM_DESTINATIONS, type Language} from '../data/dindigulData';
import {SafeImage} from './SafeImage';

interface TourismSpotlightProps {
  language: Language;
}

export const TourismSpotlight: React.FC<TourismSpotlightProps> = ({
  language,
}) => {
  return (
    <section aria-labelledby="tourism-spotlight-heading" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F3D36B]">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {language === 'ta'
                ? 'சுற்றுலா & பண்பாட்டுப் பாரம்பரியம்'
                : 'TOURISM & HERITAGE SPOTLIGHT'}
            </span>
          </div>
          <h2
            id="tourism-spotlight-heading"
            className="font-display text-lg sm:text-xl font-bold text-white mt-1"
          >
            {language === 'ta'
              ? 'திண்டுக்கல் சிறப்புச் சுற்றுலாத் தலங்கள்'
              : 'Explore Dindigul Landmarks & Eco-Booking'}
          </h2>
        </div>

        <a
          href="https://dindigul.nic.in/tourism/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#F3D36B] hover:text-white whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <span>{language === 'ta' ? 'அனைத்தும்' : 'View Portal'}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      {/* Horizontal Snap-Scroll on Mobile, Balanced 3-Column Grid on Desktop */}
      <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0">
        {TOURISM_DESTINATIONS.map((spot) => (
          <a
            key={spot.id}
            href={spot.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative snap-start shrink-0 w-[84%] sm:w-[68%] md:w-auto rounded-2xl overflow-hidden bg-[#0A2540] border border-[#D4AF37]/55 hover:border-[#D4AF37] shadow-lg transition-all duration-200 flex flex-col"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <SafeImage
                src={spot.image}
                alt={language === 'ta' ? spot.taName : spot.enName}
                fallbackTitle={language === 'ta' ? spot.taName : spot.enName}
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061526] via-[#061526]/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <div className="text-[11px] font-semibold text-[#F3D36B]">
                  {language === 'ta' ? spot.taHighlight : spot.enHighlight}
                </div>
                <h3 className="font-display text-base font-bold text-white mt-0.5 leading-snug">
                  {language === 'ta' ? spot.taName : spot.enName}
                </h3>
              </div>
            </div>

            <div className="p-4 bg-[#0A2540]/95 flex-1 flex flex-col justify-between">
              <p className="text-xs text-slate-200 leading-relaxed">
                {language === 'ta' ? spot.taTagline : spot.enTagline}
              </p>
              <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-slate-300">
                <span>
                  {language === 'ta' ? spot.taDistance : spot.enDistance}
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono-tabular text-[#F3D36B]">
                    {spot.elevation}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#F3D36B] group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                  <span>{language === 'ta' ? 'முன்பதிவு' : 'Explore'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
