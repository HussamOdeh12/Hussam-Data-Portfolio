'use client';

import React from 'react';
import {
  FileSpreadsheet,
  Database,
  ArrowDown,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers,
} from 'lucide-react';

export function FeaturedCaseStudy() {
  const bulletPoints = [
    'Developed an internal data application using Python and Streamlit to streamline structured Excel processing, data validation, SQL Server workflows, and reporting.',
    'Implemented bilingual Arabic/English header normalization, schema checks, duplicate prevention, and data-reconciliation logic to support reliable processing.',
    'Integrated SQL Server operations through SQLAlchemy and pyodbc to support CRM-related data workflows, workbook imports, and operational analysis.',
    'Built reusable processing and report-export components to reduce repetitive manual work and improve consistency across recurring data tasks.',
  ];

  const technologies = [
    'Python',
    'Streamlit',
    'SQL Server',
    'SQLAlchemy',
    'pyodbc',
    'openpyxl',
  ];

  return (
    <section id="featured-project" className="py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Badge & Title */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-400 font-mono text-xs font-semibold">
            <span>FEATURED DATA APPLICATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            ADM DataFlow
          </h2>
          <p className="text-lg sm:text-xl text-cyan-700 dark:text-cyan-400 font-medium">
            Data Processing, Automation & Reporting Application
          </p>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed pt-1">
            An internal data application built with Python and Streamlit to support structured Excel processing, data validation, SQL Server workflows, reporting, and recurring data automation tasks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Left: Key Functional Highlights */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold mb-2">
              Key Capabilities & Results
            </h3>

            <div className="space-y-3">
              {bulletPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/90 shadow-sm flex items-start gap-3.5"
                >
                  <div className="w-6 h-6 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* AI-Assisted Tooling context note */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                AI-assisted tools were used to support development, debugging, testing, and iterative improvement.
              </p>
            </div>
          </div>

          {/* Right: 3-Stage Data Flow */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/90 shadow-sm dark:shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                  <span className="font-mono text-xs font-semibold text-slate-900 dark:text-white">
                    Data Processing Pipeline
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  3-Stage Flow
                </span>
              </div>

              {/* 3 Stages Flow */}
              <div className="space-y-3 relative">
                {/* Stage 1 */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold uppercase">
                        Stage 01
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        Excel & Data Sources
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Ingestion
                  </span>
                </div>

                {/* Arrow indicator */}
                <div className="flex justify-center">
                  <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shadow-sm">
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" style={{ animationDuration: '2.5s' }} />
                  </div>
                </div>

                {/* Stage 2 */}
                <div className="p-4 rounded-xl bg-cyan-50/50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-cyan-100 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold uppercase">
                        Stage 02
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        Validation & Quality Checks
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-300 font-semibold">
                    Automated
                  </span>
                </div>

                {/* Arrow indicator */}
                <div className="flex justify-center">
                  <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shadow-sm">
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" style={{ animationDuration: '2.5s' }} />
                  </div>
                </div>

                {/* Stage 3 */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-blue-700 dark:text-blue-400 font-semibold uppercase">
                        Stage 03
                      </div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        SQL Server / Reporting
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Integration
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-500 dark:text-slate-400 text-center font-mono">
                Bilingual header normalization, duplicate detection & database sync
              </div>
            </div>
          </div>
        </div>

        {/* Technologies Strip */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 uppercase font-semibold">
            <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>Technology Stack:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-cyan-300 text-xs font-mono font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
