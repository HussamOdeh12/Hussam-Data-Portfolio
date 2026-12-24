import React from 'react';

const MARQUEE_TOOLS = [
  'SQL Server',
  'SQL',
  'Python',
  'Streamlit',
  'SQLAlchemy',
  'Alembic',
  'Excel',
  'SSMS',
  'TAMM CRM',
  'Git',
];

export function ToolMarquee() {
  return (
    <section
      aria-label="Tools and technologies"
      className="marquee-container relative border-y border-white/10 bg-[#07151D]/60 py-6"
    >
      <div className="marquee-mask mx-auto max-w-6xl overflow-hidden">
        <div className="marquee-track">
          {/* First pass */}
          <ul className="flex shrink-0 items-center gap-10 pr-10">
            {MARQUEE_TOOLS.map((tool) => (
              <li
                key={`a-${tool}`}
                className="flex items-center gap-10 whitespace-nowrap text-sm font-medium tracking-wide text-white/75 sm:text-base"
              >
                <span>{tool}</span>
                <span aria-hidden="true" className="text-[#CFFD7A]/50">
                  ·
                </span>
              </li>
            ))}
          </ul>
          {/* Duplicate pass for seamless loop */}
          <ul aria-hidden="true" className="flex shrink-0 items-center gap-10 pr-10">
            {MARQUEE_TOOLS.map((tool) => (
              <li
                key={`b-${tool}`}
                className="flex items-center gap-10 whitespace-nowrap text-sm font-medium tracking-wide text-white/75 sm:text-base"
              >
                <span>{tool}</span>
                <span className="text-[#CFFD7A]/50">·</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
