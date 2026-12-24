import fs from 'fs';
import path from 'path';
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { ToolMarquee } from '@/components/ToolMarquee';
import { FeaturedCaseStudy } from '@/components/FeaturedCaseStudy';
import { WhatIDoSection } from '@/components/WhatIDoSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { TrainingSection } from '@/components/TrainingSection';
import { AboutSection } from '@/components/AboutSection';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), 'public', 'me.jpg'));

  return (
    <div className="min-h-screen bg-[#081822] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[10px] focus:bg-[#CFFD7A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#081822]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection hasPhoto={hasPhoto} />
        <ToolMarquee />
        <FeaturedCaseStudy />
        <WhatIDoSection />
        <ExperienceSection />
        <TrainingSection />
        <AboutSection hasPhoto={hasPhoto} />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
