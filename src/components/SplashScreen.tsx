import React, {useEffect, useRef, useState} from 'react';
import {AmbientValleyBackdrop} from './AmbientValleyBackdrop';
import {TnEmblem} from './TnEmblem';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onComplete}) => {
  const [fading, setFading] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 5000);

    const doneTimer = window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 5300);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (completedRef.current) return;
    setFading(true);
    window.setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 200);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip Dindigul District splash screen"
      onClick={handleSkip}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          handleSkip();
        }
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between py-8 sm:py-10 bg-[#07192D] overflow-hidden cursor-pointer select-none transition-opacity duration-300 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-Screen 80% Vivid Living Nature, Meditating Buddha, Live-Flowing River, Mist, Blossoms & Rain */}
      <AmbientValleyBackdrop mode="splash" />

      {/* Top subtle tap-to-skip affordance */}
      <div className="relative z-10 w-full max-w-md px-4 flex justify-end">
        <span className="splash-text-shadow text-[11px] font-medium text-[#EAE2C6] hover:text-white tracking-wide px-2.5 py-1 rounded-full bg-[#07182B]/25 border border-[rgba(212,175,55,0.28)]">
          Tap anywhere to skip
        </span>
      </div>

      {/* Center Emblem & District Crest over Subtle Radial Dark-Navy Glass Glow */}
      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-sm px-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10"
          style={{
            background:
              'radial-gradient(circle, rgba(7, 24, 43, 0.55) 0%, transparent 70%)',
          }}
        />

        <div className="relative flex items-center justify-center w-24 h-24 rounded-3xl bg-[#0A2540]/80 backdrop-blur-[4px] border-2 border-[#D4AF37] shadow-[0_18px_44px_-12px_rgba(212,175,55,0.5)]">
          <TnEmblem size={54} />
        </div>

        <p className="splash-text-shadow mt-6 text-[11px] font-semibold tracking-[0.22em] text-[#F5D061]">
          TAMIL NADU GOVERNMENT
        </p>

        <h1 className="splash-text-shadow mt-2 font-display text-2xl sm:text-3xl font-bold tracking-wider text-white">
          DINDIGUL DISTRICT
        </h1>

        <p className="splash-text-shadow mt-1.5 text-sm font-medium text-[#F5E6C4] tracking-wide">
          Land of Locks &amp; Tannery • TN-57
        </p>

        <div className="mt-6 w-36 h-1 rounded-full bg-white/25 overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
          <div className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F5D061] to-[#D4AF37] animate-splash-progress" />
        </div>
      </div>

      {/* Gold Executive Partner Footer — Cleanly Centered with 16px Horizontal Padding */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4 text-center pb-safe">
        <div className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-[#F5D061]/70 to-transparent mb-3" />
        <p className="splash-text-shadow text-[10.5px] sm:text-xs font-bold tracking-[0.06em] sm:tracking-[0.11em] text-[#F5D061] leading-snug">
          TECH PARTNER: JK RD INNOVATIONS (JK LABS TN-57)
        </p>
        <p className="splash-text-shadow mt-1 text-[10.5px] font-medium text-[#EAE2C6] leading-snug">
          dindigul.nic.in • Official Citizen Super-App
        </p>
      </div>
    </div>
  );
};
