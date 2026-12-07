import React from 'react';

interface SectionTitlePillProps {
  id?: string;
  as?: 'h1' | 'h2';
  icon: React.ComponentType<{className?: string}>;
  title: string;
  rightSlot?: React.ReactNode;
  variant?: 'default' | 'translucent';
}

export const SectionTitlePill: React.FC<SectionTitlePillProps> = ({
  id,
  as = 'h1',
  icon: Icon,
  title,
  rightSlot,
}) => {
  const HeadingTag = as;

  return (
    <div className="feed-glass-pill rounded-full px-2 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
        <span
          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-[#FFF2B2] via-[#D4AF37] to-[#9E7814] text-[#0A2540] shadow-[0_2px_8px_rgba(212,175,55,0.45)] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </span>

        <HeadingTag
          id={id}
          className="ivory-text-primary font-display text-xs sm:text-sm font-bold tracking-wide truncate"
        >
          {title}
        </HeadingTag>
      </div>

      {rightSlot && (
        <div className="ambient-text-halo shrink-0 pr-1.5 sm:pr-2">
          {rightSlot}
        </div>
      )}
    </div>
  );
};
