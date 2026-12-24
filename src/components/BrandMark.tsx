import React from 'react';
import { playStoreUrl } from '../data/content';

/**
 * Iconic twin-leaf sprout emblem matching both the HTML and reference image:
 * left emerald leaf sweeping up-left, taller deeper emerald leaf sweeping up-right.
 */
export function LeafPageMark({
  className = 'w-9 h-9',
}: {
  className?: string;
  variant?: 'light' | 'dark' | 'icon';
}) {
  return (
    <svg
      viewBox="0 0 54 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="leafLeftGrad" x1="4" y1="12" x2="26" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#35B383" />
          <stop offset="100%" stopColor="#13755B" />
        </linearGradient>
        <linearGradient id="leafRightGrad" x1="48" y1="4" x2="25" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E9470" />
          <stop offset="100%" stopColor="#0A5444" />
        </linearGradient>
      </defs>
      {/* Left leaf */}
      <path
        d="M25.2 39.2C23.4 25.4 15.8 14.2 3.2 12.2C4.8 26.8 14.2 37.2 25.2 39.2Z"
        fill="url(#leafLeftGrad)"
      />
      <path
        d="M25.2 39.2C14.2 37.2 4.8 26.8 3.2 12.2C10.8 20.6 18.2 29.8 25.2 39.2Z"
        fill="#083A2F"
        opacity="0.12"
      />
      <path
        d="M11.6 19.6C16.8 24.4 21 30.6 24.4 38"
        stroke="#CCF5E2"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.68"
      />
      {/* Right leaf (taller, sweeping higher like reference) */}
      <path
        d="M25.4 39.2C27.2 20.8 36.2 7.2 50.6 4.4C49 21.8 39.2 35.6 25.4 39.2Z"
        fill="url(#leafRightGrad)"
      />
      <path
        d="M25.4 39.2C39.2 35.6 49 21.8 50.6 4.4C41.8 16 33.4 27.6 25.4 39.2Z"
        fill="#052C24"
        opacity="0.14"
      />
      <path
        d="M41.8 12.8C35.8 20.2 30.8 28.6 26.8 37.6"
        stroke="#C5F2DD"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.64"
      />
      {/* Subtle delicate stem tail */}
      <path
        d="M25.2 39.2L24.6 42.6"
        stroke="#0B5C4B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandLogo({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const heightClass =
    size === 'sm'
      ? 'h-[46px] sm:h-12'
      : size === 'lg'
        ? 'h-12 sm:h-14'
        : 'h-[46px] sm:h-12';

  return (
    <picture className="shrink-0">
      <source type="image/webp" srcSet="/assets/aistudio/image_12752e80.webp" />
      <img
        src="/assets/aistudio/image_12752e80.png"
        alt="ePaper Journal"
        width={347}
        height={132}
        decoding="async"
        className={`${heightClass} min-w-[120px] w-auto object-contain select-none mix-blend-multiply dark:mix-blend-screen dark:invert dark:hue-rotate-180 dark:brightness-110 shrink-0 ${className}`}
      />
    </picture>
  );
}

/**
 * Stacked editorial serif brand wordmark ("ePaper" / "Journal") matching the reference design.
 */
export function BrandWordmark({
  size = 'md',
}: {
  onDark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const textClass =
    size === 'sm' ? 'text-[19px]' : size === 'lg' ? 'text-[22px]' : 'text-[20px]';

  return (
    <span
      className={`font-editorial font-bold leading-[0.95] tracking-[-0.02em] text-deep inline-flex flex-col text-left ${textClass}`}
    >
      <span>ePaper</span>
      <span>Journal</span>
    </span>
  );
}

/**
 * Authentic Google Play black badge matching the reference design & HTML spec.
 */
export function GooglePlayBadge({
  medium,
  topText = 'GET IT ON',
  mainText = 'Google Play',
  size = 'md',
  className = '',
}: {
  medium: 'header' | 'hero' | 'pricing' | 'footer';
  topText?: string;
  mainText?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const sizing =
    size === 'sm'
      ? 'px-3.5 py-1.5 gap-2.5 rounded-[9px]'
      : size === 'lg'
        ? 'px-6 py-3 gap-3.5 rounded-[11px]'
        : 'px-5 py-2.5 gap-3 rounded-[11px]';

  const iconSizing = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7.5 h-7.5' : 'w-7 h-7';
  const mainTextSize =
    size === 'sm' ? 'text-[15.5px]' : size === 'lg' ? 'text-[22px]' : 'text-[20px]';
  const topTextSize =
    size === 'sm' ? 'text-[8.5px]' : size === 'lg' ? 'text-[10.5px]' : 'text-[9.5px]';

  return (
    <a
      href={playStoreUrl(medium)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center bg-[#060807] text-white border border-white/40 ring-1 ring-black/15 hover:bg-[#171B19] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_6px_18px_-6px_rgba(6,8,7,0.42)] whitespace-nowrap shrink-0 ${sizing} ${className}`}
    >
      <svg viewBox="0 0 24 24" className={`${iconSizing} shrink-0`} aria-hidden="true">
        <path
          d="M3.6 2.2C3.2 2.6 3 3.2 3 4v16c0 .8.2 1.4.6 1.8l.1.1 9-9v-.2L3.7 2.1l-.1.1z"
          fill="#00D2FF"
        />
        <path
          d="M15.7 15.9l-3-3v-.2l3-3 .1.1 3.6 2c1 .6 1 1.5 0 2l-3.6 2-.1.1z"
          fill="#FFCE00"
        />
        <path
          d="M15.8 15.8l-3.1-3.1L3.6 21.8c.3.3.9.4 1.5 0l10.7-6z"
          fill="#FF3A44"
        />
        <path
          d="M15.8 8.2L5.1 2.2C4.5 1.8 3.9 1.9 3.6 2.2l9.1 9.1 3.1-3.1z"
          fill="#00F076"
        />
      </svg>
      <span className="flex flex-col text-left leading-none">
        <span className={`${topTextSize} font-medium tracking-[0.04em] text-white/90 mb-0.5`}>
          {topText}
        </span>
        <span className={`${mainTextSize} font-semibold tracking-[-0.02em] text-white`}>
          {mainText}
        </span>
      </span>
    </a>
  );
}

export function PlayQrCode({ className = 'w-24 h-24' }: { className?: string }) {
  const modules = [
    '1111111010101111111',
    '1000001001001000001',
    '1011101011101011101',
    '1011101001001011101',
    '1011101010101011101',
    '1000001000101000001',
    '1111111010101111111',
    '0000000011000000000',
    '1011011010110110101',
    '0100100101001001010',
    '1101011011101011011',
    '0000000010101001001',
    '1111111011001110110',
    '1000001000110010011',
    '1011101011010111101',
    '1011101001101001010',
    '1011101010011100111',
    '1000001011100101001',
    '1111111001011010110',
  ];

  return (
    <div className="inline-flex flex-col items-center gap-2 rounded-2xl bg-white p-3 tile-shadow">
      <svg
        viewBox="0 0 19 19"
        className={className}
        shapeRendering="crispEdges"
        role="img"
        aria-label="QR code to open ePaper Journal on Google Play"
      >
        <rect width="19" height="19" fill="#FFFFFF" />
        {modules.map((row, y) =>
          row.split('').map((cell, x) =>
            cell === '1' ? (
              <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0F3F37" />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}
