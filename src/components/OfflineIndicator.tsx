import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';
import type {Language} from '../data/dindigulData';

interface OfflineIndicatorProps {
  language: Language;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({
  language,
}) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-4 right-4 sm:right-auto z-50 flex items-center gap-2.5 rounded-xl bg-[#0A2540] border border-[#D4AF37]/60 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-4 h-4 text-[#F3D36B] shrink-0" aria-hidden="true" />
      <span>
        {language === 'ta'
          ? 'இணைய இணைப்பு இல்லை — சேமிக்கப்பட்ட வழிகாட்டி & அவசர எண்கள் செயலில் உள்ளன.'
          : 'Offline mode — cached directory and emergency helplines remain available.'}
      </span>
    </div>
  );
};
