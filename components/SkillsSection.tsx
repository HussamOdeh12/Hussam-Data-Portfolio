'use client';

import React from 'react';
import {
  BarChart3,
  Database,
  Terminal,
  CheckCircle2,
  FileSpreadsheet,
  Workflow,
} from 'lucide-react';

interface SkillCategoryDisplay {
  title: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  skills: string[];
  focusAreas?: string[];
}

export function SkillsSection() {
  const categories: SkillCategoryDisplay[] = [
    {
      title: 'Data & Analytics',
      badge: 'Core Competencies',
      icon: BarChart3,
      description:
        'End-to-end data lifecycle capabilities from ingestion and hygiene to executive visualizations and automated workflows.',
      skills: [
        'Data Analysis',
        'Data Management',
        'Data Preparation',
        'Data Cleaning',
        'Data Validation',
        'Data Quality',
        'Reporting',
        'Data Visualization',
        'Workflow Automation',
      ],
    },
    {
      title: 'BI & Data Tools',
      badge: 'Platforms & Environments',
      icon: Database,
      description:
        'Enterprise business intelligence platforms, relational database management environments, and municipal CRM systems.',
      skills: [
        'Power BI',
        'SQL Server',
        'SQL Server Management Studio (SSMS)',
        'Microsoft Excel',
        'TAMM CRM',
      ],
    },
    {
      title: 'Programming & Automation',
      badge: 'Data Processing & Scripts',
      icon: Terminal,
      description:
        'Targeted libraries and scripting tools used to accelerate data preparation, database operations, and automated reporting.',
      skills: [
        'Python',
        'SQL',
        'Streamlit',
        'SQLAlchemy',
        'pyodbc',
        'openpyxl',
      ],
      focusAreas: [
        'Data Processing',
        'Automation',
        'SQL / Database Work',
        'Reporting Support',
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-400 font-mono text-xs font-semibold">
            <span>CORE DATA SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Data, BI & Automation Competencies
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            A focused technical skill set centered on operational data analysis, database validation, reporting dashboards, and process automation.
          </p>
        </div>

        {/* 3 Focused Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 shadow-sm hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {cat.title}
                        </h3>
                        <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 font-medium">
                          {cat.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                    {cat.description}
                  </p>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-medium hover:border-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-300 transition"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Optional Focus Roles for Programming & Automation */}
                {cat.focusAreas && (
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 font-semibold">
                      Applied Purpose:
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {cat.focusAreas.map((area, aIdx) => (
                        <div
                          key={aIdx}
                          className="px-2 py-1 rounded bg-cyan-50/50 dark:bg-cyan-950/30 text-cyan-800 dark:text-cyan-300 text-[11px] font-mono flex items-center gap-1.5"
                        >
                          <span className="w-1 h-1 rounded-full bg-cyan-500 shrink-0" />
                          <span className="truncate">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Analytical Workflow Anchor */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center gap-2">
              <Workflow className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-white font-bold">
                Operational Data Lifecycle
              </h4>
            </div>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Abu Dhabi Municipal Data Ecosystem
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold mb-1">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>01. Sourcing & Ingestion</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Extracting records from TAMM CRM and multi-sheet operational Excel workbooks with bilingual headers.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>02. Validation & Quality Checks</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Querying and verifying datasets in SQL Server / SSMS, preventing duplicate records, and reconciling discrepancies.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-700 dark:text-blue-400 font-semibold mb-1">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>03. Reporting & Automation</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Developing interactive Power BI dashboards, automated summaries, and reliable executive metrics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
