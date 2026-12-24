import React from 'react';
import Image from 'next/image';
import { Sparkle } from 'lucide-react';
import { RESUME_DATA } from '@/lib/resume-data';

interface HeroSectionProps {
  hasPhoto: boolean;
}

export function HeroSection({ hasPhoto }: HeroSectionProps) {
  const firstSentence = `${RESUME_DATA.summary.split('. ')[0]}.`;

  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 pt-32 pb-20 sm:px-6 lg:pt-36 lg:pb-24"
    >
      {/* Faint concentric circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[340px] w-[340px] rounded-full border border-white/[0.05] sm:h-[460px] sm:w-[460px]" />
        <div className="absolute h-[500px] w-[500px] rounded-full border border-white/[0.045] sm:h-[680px] sm:w-[680px]" />
        <div className="absolute h-[680px] w-[680px] rounded-full border border-white/[0.035] sm:h-[920px] sm:w-[920px]" />
        <div className="absolute h-[860px] w-[860px] rounded-full border border-white/[0.025] sm:h-[1180px] sm:w-[1180px]" />

        {/* Small green dots */}
        <span className="absolute left-[14%] top-[28%] h-1.5 w-1.5 rounded-full bg-[#2BAC72]/70" />
        <span className="absolute right-[18%] top-[24%] h-2 w-2 rounded-full bg-[#2BAC72]/55" />
        <span className="absolute left-[22%] bottom-[26%] h-2 w-2 rounded-full bg-[#2BAC72]/45" />
        <span className="absolute right-[14%] bottom-[30%] h-1.5 w-1.5 rounded-full bg-[#2BAC72]/65" />

        {/* Four-point sparkles */}
        <Sparkle
          className="absolute left-[19%] top-[38%] h-4 w-4 text-[#CFFD7A]/45"
          strokeWidth={1.5}
        />
        <Sparkle
          className="absolute right-[22%] top-[35%] h-3.5 w-3.5 text-[#2BAC72]/60"
          strokeWidth={1.5}
        />
        <Sparkle
          className="absolute right-[26%] bottom-[22%] h-4 w-4 text-[#CFFD7A]/35"
          strokeWidth={1.5}
        />
        <Sparkle
          className="absolute left-[28%] bottom-[19%] h-3 w-3 text-[#2BAC72]/50"
          strokeWidth={1.5}
        />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Round photo or HO initials circle */}
        <div className="mb-6">
          {hasPhoto ? (
            <div className="relative h-24 w-24 overflow-hidden rounded-full border border-white/20 bg-[#162734] sm:h-28 sm:w-28">
              <Image
                src="/me.jpg"
                alt={RESUME_DATA.name}
                fill
                sizes="112px"
                priority
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          ) : (
            <div
              aria-label={RESUME_DATA.name}
              className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-[#162734] font-serif text-3xl text-[#CFFD7A] sm:h-28 sm:w-28 sm:text-4xl"
            >
              {RESUME_DATA.initials}
            </div>
          )}
        </div>

        {/* Availability Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#162734]/80 px-4 py-1.5 text-xs font-medium text-white/90 sm:text-sm">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#2BAC72]"
          />
          <span>Open to Data Analyst and BI roles</span>
        </div>

        {/* Serif h1 */}
        <h1 className="font-serif text-[clamp(2.75rem,7vw,5rem)] font-normal leading-[1.05] tracking-tight text-white">
          {RESUME_DATA.name}
        </h1>

        {/* Headline */}
        <p className="mt-4 text-base font-medium text-[#CFFD7A] sm:text-lg">
          {RESUME_DATA.headline}
        </p>

        {/* First sentence of summary */}
        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-white/75 sm:text-lg">
          {firstSentence}
        </p>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${RESUME_DATA.email}`}
            id="hero-lets-talk"
            className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] bg-white px-6 py-2.5 text-sm font-semibold text-[#081822] transition-opacity duration-150 hover:opacity-90"
          >
            Let&apos;s talk
          </a>
          <a
            href={RESUME_DATA.resumePdfUrl}
            download
            id="hero-download-resume"
            className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[10px] border border-white/25 bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/5"
          >
            Download resume
          </a>
        </div>
      </div>
    </section>
  );
}
