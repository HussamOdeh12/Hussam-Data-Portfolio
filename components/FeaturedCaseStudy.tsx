'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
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
    <div className="flex h-full flex-col justify-center rounded-[16px] border border-white/12 bg-[#07151D] p-5 sm:p-6">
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

function DataFlowMockup() {
  const rows = [
    { id: 'SAMPLE-001', area: 'Permits', status: 'New', style: 'bg-[#2BAC72]/15 text-[#7AE6B3]' },
    { id: 'SAMPLE-002', area: 'Inspections', status: 'Updated', style: 'bg-amber-400/15 text-amber-200' },
    { id: 'SAMPLE-003', area: 'Maintenance', status: 'Unchanged', style: 'bg-white/10 text-white/75' },
    { id: 'SAMPLE-004', area: 'Licensing', status: 'New', style: 'bg-[#2BAC72]/15 text-[#7AE6B3]' },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="overflow-hidden rounded-[16px] border border-white/12 bg-[#07151D]">
        {/* Window header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0d1f2a] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="text-xs font-medium text-white/70">
            Import preview
          </span>
          <span className="text-[11px] tabular-nums text-[#CFFD7A]">
            4 rows
          </span>
        </div>

        {/* Summary row */}
        <div className="grid grid-cols-3 gap-2 border-b border-white/10 px-4 py-3 text-center text-xs tabular-nums">
          <div className="rounded-[8px] bg-[#2BAC72]/12 py-2">
            <div className="font-semibold text-[#7AE6B3]">2</div>
            <div className="text-[11px] text-white/65">New</div>
          </div>
          <div className="rounded-[8px] bg-amber-400/12 py-2">
            <div className="font-semibold text-amber-200">1</div>
            <div className="text-[11px] text-white/65">Updated</div>
          </div>
          <div className="rounded-[8px] bg-white/[0.06] py-2">
            <div className="font-semibold text-white/85">1</div>
            <div className="text-[11px] text-white/65">Unchanged</div>
          </div>
        </div>

        {/* Table rows */}
        <div className="p-3 sm:p-4">
          <div className="grid grid-cols-[1.2fr_1fr_auto] gap-2 border-b border-white/10 pb-2 text-[11px] font-medium text-white/55">
            <span>Case ID</span>
            <span>Area</span>
            <span className="text-right">Status</span>
          </div>
          <div className="divide-y divide-white/[0.07]">
            {rows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[1.2fr_1fr_auto] items-center gap-2 py-2.5 text-[11px] sm:text-xs"
              >
                <span className="min-w-0 truncate tabular-nums font-medium text-white/90">
                  {row.id}
                </span>
                <span className="min-w-0 truncate text-white/70">{row.area}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${row.style}`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-white/60">
        Sample data for illustration
      </p>
    </div>
  );
}

function CaseReportsMockup() {
  const areas = [
    { en: 'Permits', ar: 'التصاريح', pct: 78, count: 42 },
    { en: 'Inspections', ar: 'التفتيش', pct: 56, count: 29 },
    { en: 'Maintenance', ar: 'الصيانة', pct: 40, count: 18 },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="overflow-hidden rounded-[16px] border border-white/12 bg-[#07151D]">
        {/* Window header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0d1f2a] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <span className="text-xs font-medium text-white/70">
            Case dashboard ·{' '}
            <span lang="ar" dir="rtl">
              لوحة الحالات
            </span>
          </span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/80">
            EN / AR
          </span>
        </div>

        {/* KPI tiles */}
        <div className="grid grid-cols-3 gap-2 border-b border-white/10 px-4 py-3 text-xs tabular-nums">
          <div className="rounded-[8px] border border-white/[0.08] bg-[#162734]/70 p-2.5">
            <div className="text-[10px] text-white/60">Cases</div>
            <div className="mt-1 text-base font-semibold text-white">89</div>
          </div>
          <div className="rounded-[8px] border border-white/[0.08] bg-[#162734]/70 p-2.5">
            <div className="text-[10px] text-white/60">On SLA</div>
            <div className="mt-1 text-base font-semibold text-[#CFFD7A]">
              76%
            </div>
          </div>
          <div className="rounded-[8px] border border-white/[0.08] bg-[#162734]/70 p-2.5">
            <div className="text-[10px] text-white/60">Recurring</div>
            <div className="mt-1 text-base font-semibold text-[#7AE6B3]">
              11
            </div>
          </div>
        </div>

        {/* Service area bars */}
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between text-[11px] font-medium text-white/60">
            <span>Service areas</span>
            <span lang="ar" dir="rtl">
              مناطق الخدمة
            </span>
          </div>
          {areas.map((area) => (
            <div key={area.en} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/85">
                  {area.en}{' '}
                  <span lang="ar" dir="rtl" className="text-white/55">
                    ({area.ar})
                  </span>
                </span>
                <span className="tabular-nums text-white/75">{area.count}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#2BAC72]"
                  style={{ width: `${area.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-white/60">
        Sample data for illustration
      </p>
    </div>
  );
}

export function FeaturedCaseStudy() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const anyExpanded = Object.values(expandedCards).some(Boolean);

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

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
            const isExpanded = !!expandedCards[project.id];
            const flowSteps = PROJECT_FLOWS[project.id] ?? [];
            const stickyTop = idx === 0 ? 'lg:top-24' : 'lg:top-28';

            return (
              <article
                key={project.id}
                id={project.id}
                className={`project-card-surface noise-surface sticky-project-card rounded-[24px] border border-white/12 p-6 sm:p-8 lg:p-10 ${
                  !anyExpanded ? `lg:sticky ${stickyTop}` : 'relative'
                }`}
                style={{ zIndex: idx + 1 }}
              >
                <div className="relative z-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left column: details */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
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

                    <div className="mt-7">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`${project.id}-details`}
                        onClick={() => toggleCard(project.id)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-white px-5 py-2.5 text-sm font-semibold text-[#081822] transition-opacity duration-150 hover:opacity-90"
                      >
                        <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right column: always-visible workflow diagram */}
                  <div className="min-w-0 lg:col-span-6">
                    <WorkflowDiagram
                      steps={flowSteps}
                      label={project.pipelineLabel}
                    />
                  </div>
                </div>

                {/* Expandable details panel: full stack + sample preview */}
                {isExpanded && (
                  <div
                    id={`${project.id}-details`}
                    className="relative z-10 mt-8 border-t border-white/12 pt-6"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                      <div className="md:col-span-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CFFD7A]">
                          Full stack
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-white/85">
                          {project.stack.join(', ')}
                        </p>
                        <p className="mt-4 text-xs leading-relaxed text-white/70">
                          {project.pipelineFooter}
                        </p>
                      </div>

                      <div className="min-w-0 md:col-span-7">
                        {project.id === 'adm-dataflow' ? (
                          <DataFlowMockup />
                        ) : (
                          <CaseReportsMockup />
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
