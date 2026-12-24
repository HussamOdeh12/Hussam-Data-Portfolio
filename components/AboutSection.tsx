import Image from 'next/image';
import React from 'react';
import { Award, GraduationCap, Languages } from 'lucide-react';
import { RESUME_DATA } from '@/lib/resume-data';

interface AboutSectionProps {
  hasPhoto: boolean;
}

export function AboutSection({ hasPhoto }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CFFD7A]">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-serif text-[32px] font-normal leading-[1.1] tracking-tight text-white sm:text-[48px]"
          >
            About Me
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Background, university education, and languages.
          </p>
        </div>

        {/* Two-column content */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Summary, Education, Languages */}
          <div className="space-y-8 lg:col-span-7">
            <div className="noise-surface rounded-[24px] border border-white/12 bg-[#162734] p-7 sm:p-8">
              <p className="relative z-10 text-base leading-relaxed text-white/85 sm:text-lg">
                {RESUME_DATA.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Education */}
              {RESUME_DATA.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="noise-surface rounded-[24px] border border-white/12 bg-[#07151D] p-6 sm:col-span-2 sm:p-7"
                >
                  <div className="relative z-10">
                    <div className="flex items-center gap-2.5 text-[#CFFD7A]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      <h3 className="text-xs font-semibold uppercase tracking-[0.18em]">
                        Education
                      </h3>
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <p className="font-serif text-xl font-normal text-white sm:text-2xl">
                          {edu.degree}
                        </p>
                        <p className="mt-1 text-sm text-white/75">
                          {edu.institution}, {edu.location}
                        </p>
                      </div>
                      <p className="shrink-0 tabular-nums text-xs font-medium text-white/70 sm:pt-1.5">
                        {edu.period}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-4 text-sm text-white/80">
                      <span className="inline-flex items-center gap-2">
                        <Award
                          className="h-4 w-4 text-[#2BAC72]"
                          aria-hidden="true"
                        />
                        <span>1st in cohort</span>
                      </span>
                      <span className="tabular-nums text-white/75">
                        GPA {edu.gpa}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Languages */}
              <div className="noise-surface rounded-[24px] border border-white/12 bg-[#07151D] p-6 sm:col-span-2 sm:p-7">
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 text-[#CFFD7A]">
                    <Languages className="h-5 w-5" aria-hidden="true" />
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em]">
                      Languages
                    </h3>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-4">
                    {RESUME_DATA.languages.map((item) => (
                      <div
                        key={item.language}
                        className="rounded-[14px] border border-white/10 bg-[#162734]/60 px-4 py-3"
                      >
                        <dt className="text-sm font-semibold text-white">
                          {item.language}
                        </dt>
                        <dd className="mt-0.5 text-sm text-white/75">
                          {item.level}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Slightly tilted white-framed photo */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="w-full max-w-[340px] rotate-[2deg] rounded-[18px] bg-white p-3.5 pb-8 shadow-2xl shadow-black/40 transition-transform duration-300 hover:rotate-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-[#081822]">
                {hasPhoto ? (
                  <Image
                    src="/me.jpg"
                    alt={RESUME_DATA.name}
                    fill
                    sizes="(max-width: 1024px) 340px, 340px"
                    className="object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#162734] text-center">
                    <span className="font-serif text-7xl font-normal tracking-tight text-[#CFFD7A]">
                      {RESUME_DATA.initials}
                    </span>
                    <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                      {RESUME_DATA.location}
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="mt-4 flex items-center justify-between px-1 text-[#081822]">
                <span className="font-serif text-base font-normal">
                  {RESUME_DATA.name}
                </span>
                <span className="text-xs font-medium text-[#081822]/70">
                  {RESUME_DATA.brandSubtitle}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
