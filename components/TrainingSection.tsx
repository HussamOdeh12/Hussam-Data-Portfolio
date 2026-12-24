import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESUME_DATA } from '@/lib/resume-data';

export function TrainingSection() {
  return (
    <section
      id="training"
      aria-labelledby="training-heading"
      className="px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CFFD7A]">
            Training
          </p>
          <h2
            id="training-heading"
            className="mt-3 font-serif text-[32px] font-normal leading-[1.1] tracking-tight text-white sm:text-[48px]"
          >
            Training and Certificates
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Completed programs in prompt engineering and web development.
          </p>
        </div>

        {/* Three tall cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {RESUME_DATA.training.map((item) => {
            const hasLink = Boolean(item.certificateUrl);
            return (
              <article
                key={item.title}
                className="noise-surface flex min-h-[260px] flex-col justify-between rounded-[24px] border border-white/12 bg-[#07151D] p-7 sm:p-8"
              >
                <div className="relative z-10">
                  <p className="tabular-nums text-xs font-medium text-[#CFFD7A]">
                    {item.period}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/75">{item.issuer}</p>
                </div>

                <div className="relative z-10 mt-8 border-t border-white/10 pt-5">
                  {hasLink ? (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-between text-sm font-semibold text-white transition-colors duration-150 hover:text-[#CFFD7A]"
                    >
                      <span>{item.certificateLabel ?? 'View certificate'}</span>
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center text-sm text-white/50">
                      Certificate not linked
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
