'use client';

import React from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Database,
  BarChart3,
  FileSpreadsheet,
} from 'lucide-react';

export function AboutSection() {
  const pillars = [
    {
      title: 'Operational Data Analysis & Reporting',
      context: 'Municipal Services & KPIs',
      desc: 'Developing interactive Power BI dashboards, extracting TAMM CRM operational records, and visualizing key service performance metrics.',
      icon: BarChart3,
    },
    {
      title: 'Database Querying & SSMS Validation',
      context: 'SQL Server Management Studio',
      desc: 'Querying, inspecting, filtering, and validating structured operational datasets to maintain data completeness and reporting reliability.',
      icon: Database,
    },
    {
      title: 'Data Quality & Reconciliation',
      context: 'Microsoft Excel & SQL',
      desc: 'Applying rigorous schema checks, duplicate prevention, and reconciliation routines to eliminate inconsistencies before deliverables reach stakeholders.',
      icon: CheckCircle2,
    },
    {
      title: 'Automation & Workflow Efficiency',
      context: 'Python, Streamlit & openpyxl',
      desc: 'Streamlining repetitive workbook processing, bilingual Arabic/English header normalization, and scheduled data exports through Python automation.',
      icon: FileSpreadsheet,
    },
  ];

  return (
    <section id="about" className="py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-400 font-mono text-xs font-semibold">
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Data Analysis, Quality Assurance & Automation
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Delivering accurate operational reporting, reliable data management, and automated workflow solutions for Abu Dhabi Municipality.
          </p>
        </div>

        {/* Two-Column Layout: Narrative & Core Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Professional Story */}
          <div className="lg:col-span-6 space-y-5 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/90 shadow-sm space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                Data Analyst Role & Municipal Experience
              </h3>
              <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                I am a Data Analyst at Abu Dhabi Municipality, working with operational data, reporting, Power BI, SQL Server, TAMM CRM, Excel, and Python-based automation. My work focuses on preparing, validating, analyzing, and reconciling data to support accurate reporting and clearer operational visibility.
              </p>
              <p>
                My background includes supporting municipal digital submissions across TAMM and SmartHub platforms, which provided deep, firsthand operational insight into service lifecycles, user submission flows, error troubleshooting, and real-world data origination.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/90 shadow-sm space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                Data Management & Quality Commitment
              </h3>
              <p>
                Accurate business intelligence begins with sound data governance. Whether querying complex municipal tables in SSMS, validating multi-source Excel workbooks, or handling bilingual data, I ensure that every record is verified, clean, and auditable.
              </p>
              <p>
                To eliminate recurring bottlenecks, I build targeted automation tools—such as{' '}
                <span className="text-cyan-700 dark:text-cyan-400 font-semibold font-mono">ADM DataFlow</span>—that standardize validation routines, integrate directly with SQL Server, and produce trusted datasets for leadership reporting.
              </p>
            </div>
          </div>

          {/* Right: Core Analytical Pillars */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold mb-2">
              Key Areas of Impact & Practice
            </h3>

            <div className="space-y-3">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/30 transition-all shadow-sm"
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono text-cyan-700 dark:text-cyan-400 text-[11px] font-semibold flex items-center gap-1.5">
                        <IconComponent className="w-3.5 h-3.5" />
                        {pillar.context}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick Metrics from Resume */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-xl font-bold font-mono text-cyan-700 dark:text-cyan-400">Ranked 1st</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">In Cohort — Zarqa University (GPA: 84.3)</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-xl font-bold font-mono text-cyan-700 dark:text-cyan-400">Dubai Future</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">1 Million Prompters Certified</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
