'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { SkillsSection } from '@/components/SkillsSection';
import { FeaturedCaseStudy } from '@/components/FeaturedCaseStudy';
import { EducationCertifications } from '@/components/EducationCertifications';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ResumeModal } from '@/components/ResumeModal';

export default function HomePage() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-slate-100 flex flex-col selection:bg-cyan-500/20 selection:text-cyan-700 dark:selection:text-cyan-200 transition-colors duration-200">
      {/* Sticky Navigation */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections strictly adhering to requested hierarchy */}
      <main className="flex-1">
        {/* 1. Hero */}
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* 2. About */}
        <AboutSection />

        {/* 3. Data Analyst Experience */}
        <ExperienceSection />

        {/* 4. Core Data Skills */}
        <SkillsSection />

        {/* 5. ADM DataFlow */}
        <FeaturedCaseStudy />

        {/* 6. Education & Relevant Training */}
        <EducationCertifications />

        {/* 7. Contact */}
        <ContactSection onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Official Resume View / Print / PDF Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
