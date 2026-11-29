import React from 'react';

interface KemnakerLogoProps {
  variant?: 'navy' | 'white';
  size?: 'sm' | 'md';
}

export const KemnakerLogo: React.FC<KemnakerLogoProps> = ({
  variant = 'navy',
  size = 'sm',
}) => {
  const color = variant === 'white' ? '#FFFFFF' : '#15416E';
  const iconSize = size === 'md' ? 'w-14 h-14' : 'w-11 h-11';
  const textSize =
    size === 'md'
      ? 'text-[10.5px] leading-[1.2] tracking-[0.02em]'
      : 'text-[9.5px] leading-[1.18] tracking-[0.015em]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <g transform="rotate(45 32 32)" fill={color}>
          {/* 4-fold symmetric woven Kemnaker emblem */}
          {/* Outer corner dots */}
          <circle cx="15" cy="15" r="3.4" />
          <circle cx="49" cy="15" r="3.4" />
          <circle cx="49" cy="49" r="3.4" />
          <circle cx="15" cy="49" r="3.4" />

          {/* Top-left to bottom-right / horizontal-in-unrotated bars */}
          {/* Row 1 (y=15): short bar between x=22 and x=42 */}
          <rect x="21.5" y="11.6" width="21" height="6.8" rx="3.4" />

          {/* Row 2 (y=26.3): segmented weave */}
          <rect x="11.6" y="22.9" width="17.8" height="6.8" rx="3.4" />
          <rect x="34.6" y="22.9" width="17.8" height="6.8" rx="3.4" />

          {/* Row 3 (y=37.7): segmented weave */}
          <rect x="11.6" y="34.3" width="17.8" height="6.8" rx="3.4" />
          <rect x="34.6" y="34.3" width="17.8" height="6.8" rx="3.4" />

          {/* Row 4 (y=49): short bar between x=22 and x=42 */}
          <rect x="21.5" y="45.6" width="21" height="6.8" rx="3.4" />

          {/* Vertical-in-unrotated weaving bars */}
          {/* Col 2 (x=26.3): top-to-mid & mid-to-bottom segments */}
          <rect x="22.9" y="11.6" width="6.8" height="9.2" rx="3.4" />
          <rect x="22.9" y="23.5" width="6.8" height="17" rx="3.4" />
          <rect x="22.9" y="43.2" width="6.8" height="9.2" rx="3.4" />

          {/* Col 3 (x=37.7): top-to-mid & mid-to-bottom segments */}
          <rect x="34.3" y="11.6" width="6.8" height="9.2" rx="3.4" />
          <rect x="34.3" y="23.5" width="6.8" height="17" rx="3.4" />
          <rect x="34.3" y="43.2" width="6.8" height="9.2" rx="3.4" />
        </g>
      </svg>

      <div
        className={`flex flex-col font-bold uppercase text-left ${textSize}`}
        style={{color}}
      >
        <span>KEMENTERIAN</span>
        <span>KETENAGAKERJAAN</span>
        <span>REPUBLIK INDONESIA</span>
      </div>
    </div>
  );
};
