'use client';

import React from 'react';
import { RESUME_DATA } from '@/lib/resume-data';
import { DataNetworkScene } from './DataNetworkScene';
import {
  FileText,
  Mail,
  ArrowRight,
  Linkedin,
  Github,
  Phone,
  Layers,
  Database,
  Briefcase,
} from 'lucide-react';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Background Ambient Spotlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-cyan-500/[0.08] dark:bg-cyan-500/[0.06] blur-[130px] rounded-full" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-600/[0.05] dark:bg-blue-600/[0.05] blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Personal positioning & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Location & Professional Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-200">{RESUME_DATA.location}</span>
              <span className="text-slate-400 dark:text-slate-600">•</span>
              <span className="text-cyan-700 dark:text-cyan-400 font-medium">Abu Dhabi Municipality</span>
            </div>

            {/* Name & Positioning */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                {RESUME_DATA.name}
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-semibold text-cyan-600 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-cyan-400 dark:via-sky-300 dark:to-blue-400 leading-snug">
                {RESUME_DATA.primaryTitle}
              </p>
            </div>

            {/* Concise Value Statement */}
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Transforming operational data into reliable reporting, clear insights, and automated workflows using Power BI, SQL Server, Excel, and Python.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#experience"
                id="hero-cta-experience"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:text-slate-950 font-semibold text-xs sm:text-sm transition-all shadow-md shadow-cyan-500/20 active:scale-95"
              >
                <Briefcase className="w-4 h-4" />
                <span>View Experience</span>
              </a>

              <a
                href="#featured-project"
                id="hero-cta-adm-dataflow"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 dark:bg-slate-800/90 dark:hover:bg-slate-700/90 dark:text-slate-100 dark:border-slate-700/80 font-medium text-xs sm:text-sm transition-all shadow-sm active:scale-95"
              >
                <Database className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>View ADM DataFlow</span>
              </a>

              <button
                onClick={onOpenResume}
                id="hero-cta-resume"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 dark:bg-slate-800/60 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-700 font-medium text-xs sm:text-sm transition-all shadow-sm active:scale-95"
              >
                <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                id="hero-cta-contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/50 text-xs sm:text-sm font-medium transition"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Verified Contact & Social Links */}
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-y-3 gap-x-5 text-xs text-slate-600 dark:text-slate-400">
              <a
                href={`mailto:${RESUME_DATA.email}`}
                className="flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-500" />
                <span>{RESUME_DATA.email}</span>
              </a>

              <a
                href={`tel:${RESUME_DATA.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-500" />
                <span>{RESUME_DATA.phone}</span>
              </a>

              <a
                href={RESUME_DATA.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-500" />
                <span>linkedin.com/in/{RESUME_DATA.linkedinHandle}</span>
              </a>

              <a
                href={RESUME_DATA.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition"
              >
                <Github className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-500" />
                <span>github.com/{RESUME_DATA.githubHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3D Data Sphere Visualizer */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            <div className="relative w-full rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md overflow-hidden shadow-xl dark:shadow-2xl">
              {/* Header label */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/60 text-xs">
                <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium">
                  <Layers className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  Data Analytics & Modeling
                </span>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-300 dark:border-emerald-500/30 font-medium">
                  Interactive
                </span>
              </div>

              {/* 3D Scene */}
              <DataNetworkScene />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
