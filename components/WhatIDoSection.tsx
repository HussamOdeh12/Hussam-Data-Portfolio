import React from 'react';
import {
  BarChart3,
  Database,
  FileCode2,
  FileSpreadsheet,
  ShieldCheck,
} from 'lucide-react';
import { RESUME_DATA } from '@/lib/resume-data';

const AUTOMATION_CHIPS = [
  { label: 'Import', detail: 'Excel', rotate: '-rotate-2' },
  { label: 'Validate', detail: 'Checks', rotate: 'rotate-1' },
  { label: 'Reconcile', detail: 'Diff', rotate: '-rotate-1' },
  { label: 'Export', detail: 'Reports', rotate: 'rotate-2' },
];

export function WhatIDoSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="what-i-do-heading"
      className="px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CFFD7A]">
            Capabilities
          </p>
          <h2
            id="what-i-do-heading"
            className="mt-3 font-serif text-[32px] font-normal leading-[1.1] tracking-tight text-white sm:text-[48px]"
          >
            What I Do
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Practical data workflows from raw municipal records to clean SQL Server tables and recurring reports.
          </p>
        </div>

        {/* 4-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <article className="noise-surface flex flex-col justify-between rounded-[24px] border border-white/12 bg-[#162734] p-7">
            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-white/12 bg-[#07151D] text-[#CFFD7A]">
                <ShieldCheck className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-normal leading-snug text-white">
                Data cleaning and validation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Query, clean and validate datasets using SSMS, SQL and Excel to check accuracy and completeness before reporting.
              </p>
            </div>
            <p className="relative z-10 mt-6 text-xs font-medium tracking-wide text-[#2BAC72]">
              SSMS · SQL · Excel
            </p>
          </article>

          {/* Card 2 */}
          <article className="noise-surface flex flex-col justify-between rounded-[24px] border border-white/12 bg-[#162734] p-7">
            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-white/12 bg-[#07151D] text-[#CFFD7A]">
                <Database className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-normal leading-snug text-white">
                Data modeling and ETL into SQL Server
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Structure municipal case data with SQLAlchemy models, Alembic migrations and duplicate-safe SQL Server imports.
              </p>
            </div>
            <p className="relative z-10 mt-6 text-xs font-medium tracking-wide text-[#2BAC72]">
              SQL Server · SQLAlchemy · Alembic
            </p>
          </article>

          {/* Card 3 */}
          <article className="noise-surface flex flex-col justify-between rounded-[24px] border border-white/12 bg-[#162734] p-7 md:col-span-2 lg:col-span-1">
            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-white/12 bg-[#07151D] text-[#CFFD7A]">
                <BarChart3 className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="mt-6 font-serif text-2xl font-normal leading-snug text-white">
                Dashboards and Excel/HTML reports
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Build dashboards and recurring Excel and offline HTML reports covering CRM case and contact center performance data.
              </p>
            </div>
            <p className="relative z-10 mt-6 text-xs font-medium tracking-wide text-[#2BAC72]">
              Dashboards · Excel · HTML
            </p>
          </article>

          {/* Card 4: Wide Python Automation card with floating file chips */}
          <article className="noise-surface rounded-[24px] border border-white/12 bg-[#07151D] p-7 sm:p-8 md:col-span-2 lg:col-span-3">
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-white/12 bg-[#162734] text-[#CFFD7A]">
                  <FileCode2 className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal leading-snug text-white sm:text-3xl">
                  Python automation
                </h3>
                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-white/75 sm:text-base">
                  Streamline repeatable Excel-to-SQL Server processing with Streamlit, pyodbc and openpyxl — validating inputs, detecting row-level changes and generating exports.
                </p>
              </div>

              {/* Floating file chips */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-6">
                {AUTOMATION_CHIPS.map((chip) => (
                  <div
                    key={chip.label}
                    className={`flex flex-col items-center justify-center rounded-[16px] border border-white/15 bg-[#162734] px-4 py-5 text-center transition-transform duration-150 hover:rotate-0 hover:-translate-y-0.5 ${chip.rotate}`}
                  >
                    <FileSpreadsheet
                      className="h-5 w-5 text-[#2BAC72]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="mt-2.5 text-sm font-semibold text-white">
                      {chip.label}
                    </span>
                    <span className="mt-0.5 text-[11px] text-white/60">
                      {chip.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* Full Toolkit: all 6 skill groups as compact rows */}
        <div className="noise-surface mt-10 rounded-[24px] border border-white/12 bg-[#162734]/75 p-6 sm:p-8">
          <div className="relative z-10">
            <h3 className="font-serif text-xl font-normal text-white sm:text-2xl">
              Full toolkit
            </h3>
            <dl className="mt-6 divide-y divide-white/10 border-t border-white/10">
              {RESUME_DATA.skillsCategories.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 gap-1.5 py-4 md:grid-cols-[240px_1fr] md:gap-6"
                >
                  <dt className="text-sm font-semibold text-[#CFFD7A]">
                    {group.category}
                  </dt>
                  <dd className="text-sm leading-relaxed text-white/75">
                    {group.skills.join(', ')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
