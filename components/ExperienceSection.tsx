'use client';

import React from 'react';
import { RESUME_DATA } from '@/lib/resume-data';
import {
  Calendar,
  MapPin,
  Database,
  Building2,
} from 'lucide-react';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-400 font-mono text-xs font-semibold">
            <span>PROFESSIONAL EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Municipal Data Operations & Platform Support
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Direct operational and analytical delivery within Abu Dhabi&apos;s government digital services ecosystem.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {RESUME_DATA.experiences.map((exp, idx) => {
            const isCurrent = exp.period.includes('Present');

            return (
              <div
                key={idx}
                className={`relative rounded-2xl border transition-all p-6 sm:p-8 ${
                  isCurrent
                    ? 'bg-white dark:bg-slate-900/70 border-cyan-500/40 shadow-sm dark:shadow-[0_0_30px_rgba(6,182,212,0.08)]'
                    : 'bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80 shadow-sm'
                }`}
              >
                {/* Header row with role, company, dates */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-5">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                        {idx === 0 ? <Database className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {exp.role}
                      </h3>
                      {isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 font-medium">
                          Current Role
                        </span>
                      )}
                    </div>

                    <div className="text-sm flex flex-wrap items-center gap-2 pt-1">
                      <span className="font-semibold text-cyan-700 dark:text-cyan-300">{exp.company}</span>
                      <span className="text-slate-400 dark:text-slate-600">•</span>
                      <span className="text-slate-500 dark:text-slate-400 text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-mono text-cyan-700 dark:text-cyan-300 w-fit">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Role context summary */}
                <div className="mt-5 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {exp.summary}
                </div>

                {/* Verbatim Bullet Points */}
                <div className="mt-6 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold">
                    Key Deliverables & Responsibilities:
                  </div>
                  <ul className="space-y-2.5">
                    {exp.bulletPoints.map((bp, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2 shrink-0" />
                        <span className="leading-relaxed">{bp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies and Domain tags */}
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mr-2">Environment & Tools:</span>
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
