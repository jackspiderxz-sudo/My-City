import React from 'react';
import {
  Home,
  Landmark,
  LayoutGrid,
  Mountain,
  PhoneCall,
} from 'lucide-react';
import {
  TAB_META,
  type Language,
  type SuperTabId,
} from '../data/superAppData';

interface MobileBottomNavProps {
  language: Language;
  activeTab: SuperTabId;
  onSelectTab: (tab: SuperTabId) => void;
}

const BOTTOM_TABS: {
  id: SuperTabId;
  icon: React.ComponentType<{className?: string}>;
}[] = [
  {id: 'home', icon: Home},
  {id: 'services', icon: LayoutGrid},
  {id: 'tourism', icon: Mountain},
  {id: 'contacts', icon: PhoneCall},
  {id: 'govportal', icon: Landmark},
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  language,
  activeTab,
  onSelectTab,
}) => {
  return (
    <nav
      aria-label={language === 'ta' ? 'கீழ் வழிசெலுத்தல்' : 'Bottom Navigation'}
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-nav-bottom pb-safe"
    >
      <div className="grid grid-cols-5 h-16 max-w-xl mx-auto">
        {BOTTOM_TABS.map(({id, icon: Icon}) => {
          const meta = TAB_META[id];
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`ambient-text-halo relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-1 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D4AF37] ${
                isActive
                  ? 'text-[#F5D061]'
                  : 'text-[#EAE2C6]/85 hover:text-[#F5F0DC]'
              }`}
            >
              {isActive && (
                <span
                  className="absolute -top-[1px] left-2 right-2 h-[3px] rounded-b-full bg-gradient-to-r from-[#B8860B] via-[#C59B27] to-[#B8860B] shadow-[0_1px_6px_rgba(184,134,11,0.75)]"
                  aria-hidden="true"
                />
              )}
              <Icon
                className="w-[21px] h-[21px] shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                aria-hidden="true"
              />
              <span className="text-[10px] font-semibold tracking-tight leading-tight truncate max-w-full">
                {language === 'ta' ? meta.taLabel : meta.enLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
