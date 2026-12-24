'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { RESUME_DATA } from '@/lib/resume-data';

interface WorkflowStep {
  title: string;
  note: string;
}

const PROJECT_FLOWS: Record<string, WorkflowStep[]> = {
  'adm-dataflow': [
    {
      title: 'Excel workbooks',
      note: 'Arabic and English data',
    },
    {
      title: 'Validate and preview',
      note: 'Checked before import',
    },
    {
      title: '107-column data contract',
      note: 'Change detection and duplicate prevention',
    },
    {
      title: 'SQL Server',
      note: 'SQLAlchemy models, Alembic migrations',
    },
    {
      title: 'Outputs',
      note: 'Excel exports and offline HTML reports',
    },
  ],
  'adm-case-reports': [
    {
      title: 'CRM case file',
      note: 'Local application',
    },
    {
      title: 'Pre-save check',
      note: 'New, updated, unchanged and quality flags',
    },
    {
      title: 'SQLite',
      note: 'Stored locally',
    },
    {
      title: 'Bilingual dashboard',
      note: 'Trends, SLA status, case types, service areas, recurring cases',
    },
    {
      title: 'Excel report',
      note: 'Native charts in Arabic or English',
    },
  ],
};

function WorkflowDiagram({
  steps,
  label,
}: {
  steps: WorkflowStep[];
  label: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="rounded-[16px] border border-white/12 bg-[#07151D] p-5 sm:p-6">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#CFFD7A]">
        {label}
      </p>

      <ol className="m-0 list-none p-0">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          return (
            <li
              key={step.title}
              className="grid grid-cols-[20px_minmax(0,1fr)] gap-3"
            >
              {/* Column 1: 20px marker + animated connecting line */}
              <div className="relative flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#CFFD7A] bg-[#081822] text-[11px] font-semibold tabular-nums text-[#CFFD7A]"
                >
                  {index + 1}
                </span>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="relative w-[2px] flex-1 min-h-[20px] bg-white/10"
                  >
                    <motion.span
                      className="block h-full w-full origin-top bg-[#2BAC72]"
                      initial={
                        shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }
                      }
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.35,
                              delay: index * 0.08,
                              ease: 'easeOut',
                            }
                      }
                    />
                  </div>
                )}
              </div>

              {/* Column 2: flexible text (always visible, never animated) */}
              <div className={`min-w-0 ${isLast ? 'pb-0' : 'pb-5'}`}>
                <p className="text-[15px] font-semibold leading-snug text-[#FFFFFF]">
                  {step.title}
                </p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-[rgba(255,255,255,0.75)]">
                  {step.note}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function FeaturedCaseStudy() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header: lime uppercase label, centered serif heading, grey subtitle */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CFFD7A]">
            Selected work
          </p>
          <h2
            id="work-heading"
            className="mt-3 font-serif text-[32px] font-normal leading-[1.1] tracking-tight text-white sm:text-[48px]"
          >
            Featured Projects
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            {RESUME_DATA.sections.projects.subtitle}
          </p>
        </div>

        {/* Sticky stacking project cards on desktop; normal stack on mobile */}
        <div className="space-y-8 lg:space-y-12">
          {RESUME_DATA.projects.map((project, idx) => {
            const flowSteps = PROJECT_FLOWS[project.id] ?? [];
            const stickyTop = idx === 0 ? 'lg:top-24' : 'lg:top-28';

            return (
              <article
                key={project.id}
                id={project.id}
                className={`project-card-surface noise-surface sticky-project-card rounded-[24px] border border-white/12 p-6 sm:p-8 lg:p-10 lg:sticky ${stickyTop}`}
                style={{ zIndex: idx + 1 }}
              >
                <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left column: details */}
                  <div className="lg:col-span-6">
                    <p className="text-xs font-medium tracking-wide text-[#CFFD7A]/90">
                      {project.stack.join(' · ')}
                    </p>

                    <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-base leading-relaxed text-white/75">
                      {project.subtitle}
                    </p>

                    <hr className="my-6 border-white/12" />

                    <ul className="space-y-3">
                      {project.bulletPoints.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-white/85 sm:text-[15px]"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#2BAC72]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 text-xs text-white/60">
                      {project.note}
                    </p>
                  </div>

                  {/* Right column: always-visible workflow diagram fitted to content and aligned to top */}
                  <div className="min-w-0 self-start lg:col-span-6">
                    <WorkflowDiagram
                      steps={flowSteps}
                      label={project.pipelineLabel}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
