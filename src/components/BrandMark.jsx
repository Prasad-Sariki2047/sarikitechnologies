import React from 'react';
import { cn } from '@/lib/utils';

const sizeClasses = {
  sm: 'h-12 w-12',
  md: 'h-16 w-16',
  lg: 'h-24 w-24',
  xl: 'h-32 w-32',
};

const BrandMark = ({ size = 'md', className }) => {
  return (
    <div className={cn('relative inline-flex items-center justify-center', sizeClasses[size], className)}>
      <div className="absolute inset-0 rounded-[32%] bg-[radial-gradient(circle,rgba(45,221,255,0.22),transparent_72%)] blur-xl" />
      <svg
        aria-hidden="true"
        className="relative z-10 h-full w-full drop-shadow-[0_0_22px_rgba(45,221,255,0.16)]"
        fill="none"
        viewBox="0 0 160 160"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="sariki-face" x1="20" x2="140" y1="24" y2="130" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7EF7FF" />
            <stop offset="1" stopColor="#15B9E4" />
          </linearGradient>
          <linearGradient id="sariki-body" x1="44" x2="118" y1="86" y2="154" gradientUnits="userSpaceOnUse">
            <stop stopColor="#148FC2" />
            <stop offset="1" stopColor="#0A5A90" />
          </linearGradient>
        </defs>

        <path d="M63 19V34" stroke="#0A245B" strokeLinecap="round" strokeWidth="8" />
        <path d="M97 19V34" stroke="#0A245B" strokeLinecap="round" strokeWidth="8" />
        <circle cx="63" cy="12" fill="#FFD138" r="8" stroke="#0A245B" strokeWidth="6" />
        <circle cx="97" cy="12" fill="#FFD138" r="8" stroke="#0A245B" strokeWidth="6" />

        <rect
          fill="url(#sariki-face)"
          height="78"
          rx="20"
          stroke="#0A245B"
          strokeWidth="8"
          width="100"
          x="30"
          y="32"
        />
        <path d="M28 62H20C15.6 62 12 65.6 12 70V88C12 92.4 15.6 96 20 96H28V62Z" fill="#FFD138" stroke="#0A245B" strokeLinejoin="round" strokeWidth="8" />
        <path d="M132 62H140C144.4 62 148 65.6 148 70V88C148 92.4 144.4 96 140 96H132V62Z" fill="#FFD138" stroke="#0A245B" strokeLinejoin="round" strokeWidth="8" />
        <circle cx="60" cy="72" fill="#071C4E" r="9" />
        <circle cx="100" cy="72" fill="#071C4E" r="9" />
        <path d="M63 93C66.8 99 73.3 102 80 102C86.7 102 93.2 99 97 93" stroke="#071C4E" strokeLinecap="round" strokeWidth="8" />

        <path d="M42 112H118V154H42V112Z" fill="url(#sariki-body)" stroke="#0A245B" strokeLinejoin="round" strokeWidth="8" />
        <path d="M39 118L23 131" stroke="#0A245B" strokeLinecap="round" strokeWidth="8" />
        <path d="M121 118L137 131" stroke="#0A245B" strokeLinecap="round" strokeWidth="8" />
        <path d="M18 126C12 126 8 130 8 136C8 142 12 146 18 146" stroke="#0A245B" strokeLinecap="round" strokeWidth="8" />
        <path d="M142 126C148 126 152 130 152 136C152 142 148 146 142 146" stroke="#0A245B" strokeLinecap="round" strokeWidth="8" />

        <path
          d="M92 122H72C68 122 64 125 64 130C64 135 68 138 72 138H88C92 138 96 141 96 146C96 151 92 154 88 154H64"
          stroke="#FFA62B"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="10"
        />
      </svg>
    </div>
  );
};

export default BrandMark;
