'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { RESUME_DATA } from '@/lib/resume-data';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'current-work',
    question: 'What do you work on now?',
    answer:
      'Data Analyst at Abu Dhabi Municipality since June 2026: dashboards, reports, data cleaning, validation and modeling of municipal case data.',
  },
  {
    id: 'previous-work',
    question: 'What did you do before?',
    answer:
      'Technical support for the TAMM and SmartHub platforms, January 2024 to June 2026.',
  },
  {
    id: 'project-sources',
    question: 'Are the project sources public?',
    answer:
      'These projects work with internal CRM data, so source code and real screens are not shown here.',
  },
  {
    id: 'languages',
    question: 'Which languages do you speak?',
    answer: 'Arabic (native) and English (intermediate).',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = RESUME_DATA.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CFFD7A]">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-serif text-[32px] font-normal leading-[1.1] tracking-tight text-white sm:text-[48px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Direct contact details and answers to common questions.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Contact card */}
          <aside className="noise-surface rounded-[24px] border border-white/12 bg-[#162734] p-7 sm:p-8 lg:col-span-5">
            <div className="relative z-10">
              <h3 className="font-serif text-2xl font-normal leading-snug text-white sm:text-[28px]">
                Have a question or an opportunity?
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-white px-5 py-2.5 text-sm font-semibold text-[#081822] transition-colors duration-150 hover:bg-[#CFFD7A]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Let&apos;s talk</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] border border-white/25 bg-transparent px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/50 hover:bg-white/5"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#CFFD7A]"
                        aria-hidden="true"
                      />
                      <span className="text-[#CFFD7A]">Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-white/80">
                <a
                  href={`tel:${RESUME_DATA.phone.replace(/\s+/g, '')}`}
                  className="flex min-h-[44px] items-center gap-3 rounded-[10px] px-2 transition-colors duration-150 hover:bg-white/5 hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#2BAC72]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{RESUME_DATA.phone}</span>
                </a>

                <a
                  href={RESUME_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-[10px] px-2 transition-colors duration-150 hover:bg-white/5 hover:text-white"
                >
                  <Linkedin
                    className="h-4 w-4 shrink-0 text-[#2BAC72]"
                    aria-hidden="true"
                  />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={RESUME_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-[10px] px-2 transition-colors duration-150 hover:bg-white/5 hover:text-white"
                >
                  <Github
                    className="h-4 w-4 shrink-0 text-[#2BAC72]"
                    aria-hidden="true"
                  />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Right: Accordion */}
          <div className="space-y-4 lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div
                  key={item.id}
                  className="noise-surface overflow-hidden rounded-[24px] border border-white/12 bg-[#07151D]"
                >
                  <h3 className="relative z-10 m-0">
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[68px] w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-150 hover:bg-white/[0.03] sm:px-7"
                    >
                      <span className="font-serif text-lg font-normal text-white sm:text-xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#CFFD7A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.22, ease: 'easeOut' }
                        }
                        className="relative z-10 overflow-hidden"
                      >
                        <p className="border-t border-white/10 px-6 pb-6 pt-4 text-sm leading-relaxed text-white/75 sm:px-7 sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
