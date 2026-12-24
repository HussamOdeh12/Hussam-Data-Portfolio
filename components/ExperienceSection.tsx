import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { RESUME_DATA } from '@/lib/resume-data';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CFFD7A]">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-serif text-[32px] font-normal leading-[1.1] tracking-tight text-white sm:text-[48px]"
          >
            Where I&apos;ve Worked
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            {RESUME_DATA.sections.experience.subtitle}
          </p>
        </div>

        {/* Two equal cards side by side (stacked on mobile), no marquee */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {RESUME_DATA.experiences.map((exp) => (
            <article
              key={`${exp.role}-${exp.period}`}
              className="noise-surface flex flex-col rounded-[24px] border border-white/12 bg-[#162734] p-7 sm:p-8"
            >
              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#CFFD7A]">
                    {exp.company}
                  </p>
                  <span className="tabular-nums text-xs font-medium text-white/65">
                    {exp.period}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-normal leading-snug text-white sm:text-[26px]">
                  {exp.role}
                </h3>

                <hr className="my-5 border-white/12" />

                <ul className="space-y-3">
                  {exp.bulletPoints.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-white/80"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2BAC72]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
