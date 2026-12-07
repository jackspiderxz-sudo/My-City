import React from 'react';

interface TnEmblemProps {
  size?: number;
  className?: string;
}

export const TnEmblem: React.FC<TnEmblemProps> = ({
  size = 24,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path d="M32 6L36 14H28L32 6Z" fill="#D4AF37" />
    <rect x="25" y="16" width="14" height="5" rx="1" fill="#D4AF37" />
    <rect x="21" y="23" width="22" height="6" rx="1" fill="#D4AF37" />
    <rect x="17" y="31" width="30" height="7" rx="1" fill="#D4AF37" />
    <path d="M13 40H51V50H38V44H26V50H13V40Z" fill="#D4AF37" />
    <rect
      x="10"
      y="52"
      width="44"
      height="4"
      rx="2"
      fill="#6B1D2F"
      stroke="#D4AF37"
      strokeWidth="1"
    />
  </svg>
);
