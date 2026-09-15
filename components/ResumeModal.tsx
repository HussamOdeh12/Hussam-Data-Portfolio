'use client';

import React, { useState } from 'react';
import { RESUME_DATA } from '@/lib/resume-data';
import {
  X,
  Printer,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Award,
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RESUME_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-slate-800 dark:text-slate-200">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-100 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 flex items-center justify-center text-cyan-700 dark:text-cyan-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white font-mono">Curriculum Vitae</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{RESUME_DATA.name} • Official Record</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              id="resume-print-btn"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              id="resume-modal-close-btn"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Resume Content */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 print:p-0 print:bg-white print:text-black">
          {/* Resume Header */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {RESUME_DATA.name}
            </h1>
            <p className="text-cyan-700 dark:text-cyan-400 font-medium text-sm sm:text-base mt-1">
              {RESUME_DATA.primaryTitle}
            </p>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {RESUME_DATA.location}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {RESUME_DATA.phone}
              </span>
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1 text-cyan-700 dark:text-cyan-400 hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                {RESUME_DATA.email}
                {copiedEmail && <span className="text-[10px] text-emerald-600 dark:text-emerald-400">(Copied)</span>}
              </button>
              <a
                href={RESUME_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                <Linkedin className="w-3.5 h-3.5" />
                {RESUME_DATA.linkedinHandle}
              </a>
              <a
                href={RESUME_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                <Github className="w-3.5 h-3.5" />
                {RESUME_DATA.githubHandle}
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {RESUME_DATA.summary}
            </p>
          </div>

          {/* Technical Skills & Competencies */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              Technical Skills & Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {RESUME_DATA.skillsCategories.map((cat, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80">
                  <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1">{cat.category}</div>
                  <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {cat.skills.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              Professional Experience
            </h2>
            <div className="space-y-6">
              {RESUME_DATA.experiences.map((exp, i) => (
                <div key={i} className="border-l-2 border-slate-200 dark:border-slate-800 pl-4 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                    <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold">{exp.period}</span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {exp.company} • {exp.location}
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {exp.bulletPoints.map((bp, j) => (
                      <li key={j} className="leading-relaxed">{bp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Project / Application */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              Key Project / Application
            </h2>

            {/* ADM DataFlow */}
            <div className="p-4 rounded-xl bg-cyan-50 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-500/30 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <h3 className="text-sm font-bold text-cyan-900 dark:text-cyan-300">
                  {RESUME_DATA.featuredProject.title} | {RESUME_DATA.featuredProject.subtitle}
                </h3>
                <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 font-medium">Internal Data Application</span>
              </div>
              <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
                Stack: {RESUME_DATA.featuredProject.stack.join(', ')}
              </div>
              <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {RESUME_DATA.featuredProject.bulletPoints.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              Education
            </h2>
            {RESUME_DATA.education.map((edu, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80">
                <div className="flex flex-wrap items-baseline justify-between gap-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                  <span className="text-xs font-mono text-cyan-700 dark:text-cyan-400 font-semibold">{edu.period}</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {edu.institution} • {edu.location}
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400">
                    ★ {edu.honors}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 font-mono">GPA: {edu.gpa}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Professional Training & Certifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              Professional Training & Certifications
            </h2>
            <div className="space-y-3">
              {RESUME_DATA.certifications.map((cert, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800/80 text-xs space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 dark:text-slate-200">{cert.title}</span>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{cert.period}</span>
                  </div>
                  <div className="text-cyan-700 dark:text-cyan-400 font-medium">{cert.issuer}</div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">{cert.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-700 dark:text-cyan-400 font-semibold mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              Languages
            </h2>
            <div className="flex flex-wrap gap-4 text-xs">
              {RESUME_DATA.languages.map((l, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-white">{l.language}:</span>{' '}
                  <span className="text-slate-600 dark:text-slate-300">{l.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 flex items-center justify-between text-xs">
          <div className="text-slate-500 dark:text-slate-400">
            Authoritative source: Official Resume
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-lg bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-semibold hover:bg-cyan-500 dark:hover:bg-cyan-400 transition"
            >
              Print / Save as PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
