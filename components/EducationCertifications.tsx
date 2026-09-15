'use client';

import React from 'react';
import { RESUME_DATA } from '@/lib/resume-data';
import {
  GraduationCap,
  Award,
  Calendar,
  MapPin,
  Languages,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export function EducationCertifications() {
  return (
    <section id="education" className="py-20 border-t border-slate-200 dark:border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-400 font-mono text-xs font-semibold">
            <span>ACADEMIC & PROFESSIONAL CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Education & Applied Training
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Academic degree in Internet Technology and verified applied training in AI-assisted productivity and automation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Education & Academic Achievement */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              University Education
            </h3>

            {RESUME_DATA.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/60 border border-cyan-500/30 shadow-sm dark:shadow-[0_0_25px_rgba(6,182,212,0.06)] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-amber-50 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 font-bold flex items-center gap-1.5">
                    ★ {edu.honors}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {edu.period}
                  </span>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {edu.degree}
                  </h4>
                  <div className="text-cyan-700 dark:text-cyan-400 font-medium text-sm mt-1">
                    {edu.institution}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {edu.location}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">Cumulative GPA:</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white font-mono px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    {edu.gpa}
                  </span>
                </div>
              </div>
            ))}

            {/* Languages Card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 shadow-sm space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
                <Languages className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                Language Proficiencies
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RESUME_DATA.languages.map((lang, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">{lang.language}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lang.proficiency}</div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-cyan-300 font-medium">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Training & Certifications */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              Verified Professional Training
            </h3>

            {RESUME_DATA.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/60 border border-cyan-200 dark:border-cyan-500/30 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold">
                    {cert.period}
                  </span>
                </div>

                <div className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                  {cert.issuer}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cert.details}
                </p>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">Domain:</span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Applied AI & Productivity</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
