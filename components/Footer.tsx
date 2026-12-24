import React from 'react';
import { RESUME_DATA } from '@/lib/resume-data';

function SqlSticker() {
  return (
    <svg
      width="108"
      height="66"
      viewBox="0 0 108 66"
      fill="none"
      role="img"
      aria-label="SQL"
      className="-rotate-6 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-rotate-2 hover:scale-105"
    >
      <rect
        x="3"
        y="3"
        width="102"
        height="60"
        rx="16"
        fill="#CFFD7A"
        stroke="#FFFFFF"
        strokeWidth="4"
      />
      <ellipse
        cx="31"
        cy="24"
        rx="11"
        ry="4.5"
        stroke="#081822"
        strokeWidth="2.5"
      />
      <path
        d="M20 24v16c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V24"
        stroke="#081822"
        strokeWidth="2.5"
      />
      <path
        d="M20 32c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5"
        stroke="#081822"
        strokeWidth="2.5"
      />
      <text
        x="50"
        y="40"
        fill="#081822"
        fontSize="20"
        fontWeight="800"
        fontFamily="var(--font-manrope), system-ui, sans-serif"
      >
        SQL
      </text>
    </svg>
  );
}

function PythonSticker() {
  return (
    <svg
      width="124"
      height="68"
      viewBox="0 0 124 68"
      fill="none"
      role="img"
      aria-label="Python"
      className="rotate-3 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:rotate-0 hover:scale-105"
    >
      <rect
        x="3"
        y="3"
        width="118"
        height="62"
        rx="31"
        fill="#162734"
        stroke="#FFFFFF"
        strokeWidth="4"
      />
      <path
        d="M25 27c0-4 3.5-7 7.5-7h5c4 0 7 3 7 7v6H29a4 4 0 0 0-4 4v2h-3c-3 0-5-2.5-5-6v-2c0-3.5 2.5-4 8-4Z"
        fill="#2BAC72"
      />
      <path
        d="M44.5 41c0 4-3.5 7-7.5 7h-5c-4 0-7-3-7-7v-6h15.5a4 4 0 0 0 4-4v-2h3c3 0 5 2.5 5 6v2c0 3.5-2.5 4-8 4Z"
        fill="#CFFD7A"
      />
      <circle cx="30" cy="24.5" r="1.8" fill="#081822" />
      <circle cx="39.5" cy="43.5" r="1.8" fill="#081822" />
      <text
        x="55"
        y="40"
        fill="#FFFFFF"
        fontSize="16"
        fontWeight="700"
        fontFamily="var(--font-manrope), system-ui, sans-serif"
      >
        Python
      </text>
    </svg>
  );
}

function EtlSticker() {
  return (
    <svg
      width="104"
      height="66"
      viewBox="0 0 104 66"
      fill="none"
      role="img"
      aria-label="ETL"
      className="-rotate-3 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:rotate-1 hover:scale-105"
    >
      <path
        d="M16 4h72l12 29-12 29H16L4 33 16 4Z"
        fill="#2BAC72"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="33" r="4.5" fill="#CFFD7A" />
      <circle cx="80" cy="33" r="4.5" fill="#081822" />
      <path
        d="M29 33h5M70 33h5"
        stroke="#081822"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="52"
        y="39"
        textAnchor="middle"
        fill="#081822"
        fontSize="19"
        fontWeight="800"
        fontFamily="var(--font-manrope), system-ui, sans-serif"
      >
        ETL
      </text>
    </svg>
  );
}

function TableSticker() {
  return (
    <svg
      width="82"
      height="70"
      viewBox="0 0 82 70"
      fill="none"
      role="img"
      aria-label="Data table"
      className="rotate-6 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:rotate-2 hover:scale-105"
    >
      <rect
        x="4"
        y="4"
        width="74"
        height="62"
        rx="14"
        fill="#07151D"
        stroke="#FFFFFF"
        strokeWidth="4"
      />
      <rect x="13" y="14" width="56" height="12" rx="4" fill="#CFFD7A" />
      <rect x="13" y="30" width="20" height="8" rx="2.5" fill="#2BAC72" />
      <rect x="37" y="30" width="32" height="8" rx="2.5" fill="#1E3545" />
      <rect x="13" y="42" width="20" height="8" rx="2.5" fill="#1E3545" />
      <rect x="37" y="42" width="32" height="8" rx="2.5" fill="#2BAC72" opacity="0.65" />
      <line x1="19" y1="20" x2="36" y2="20" stroke="#081822" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="44" y1="20" x2="62" y2="20" stroke="#081822" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function ChartSticker() {
  return (
    <svg
      width="86"
      height="70"
      viewBox="0 0 86 70"
      fill="none"
      role="img"
      aria-label="Bar chart"
      className="-rotate-6 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-rotate-1 hover:scale-105"
    >
      <rect
        x="4"
        y="4"
        width="78"
        height="62"
        rx="14"
        fill="#162734"
        stroke="#FFFFFF"
        strokeWidth="4"
      />
      <rect x="17" y="37" width="10" height="17" rx="3" fill="#2BAC72" />
      <rect x="32" y="27" width="10" height="27" rx="3" fill="#CFFD7A" />
      <rect x="47" y="32" width="10" height="22" rx="3" fill="#FFFFFF" opacity="0.85" />
      <rect x="62" y="18" width="10" height="36" rx="3" fill="#CFFD7A" />
      <path
        d="M15 55h58"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 pb-14 pt-16 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        {/* Sticker-style SVG shapes */}
        <div
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-7"
          aria-label="Core tools and concepts"
        >
          <SqlSticker />
          <PythonSticker />
          <EtlSticker />
          <TableSticker />
          <ChartSticker />
        </div>

        {/* Social & email links */}
        <nav
          aria-label="Footer links"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-white/80"
        >
          <a
            href={RESUME_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#CFFD7A]"
          >
            LinkedIn
          </a>
          <a
            href={RESUME_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#CFFD7A]"
          >
            GitHub
          </a>
          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-[#CFFD7A]"
          >
            Email
          </a>
        </nav>

        {/* Attribution */}
        <p className="mt-6 text-xs text-white/55">
          Design adapted from Personalfolio by @sunalsood &amp; @shashpicious_
        </p>
      </div>
    </footer>
  );
}
