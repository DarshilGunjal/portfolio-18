'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CLIENT_LOGOS, type ClientLogo } from '@/data/portfolio';

function MonochromeGlyph({ glyph }: { glyph: ClientLogo['glyph'] }) {
  switch (glyph) {
    case 'pulse':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-white/80" fill="none" stroke="currentColor">
          <circle cx="16" cy="16" r="10" strokeWidth="1.5" />
          <path d="M9 16h3l2.5-5 3 10 2.5-5H23" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-white/80" fill="none" stroke="currentColor">
          <rect x="6" y="6" width="8" height="8" rx="1.5" strokeWidth="1.5" />
          <rect x="18" y="6" width="8" height="8" rx="1.5" strokeWidth="1.5" />
          <rect x="6" y="18" width="8" height="8" rx="1.5" strokeWidth="1.5" />
          <rect x="18" y="18" width="8" height="8" rx="1.5" strokeWidth="1.5" />
        </svg>
      );
    case 'stack':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-white/80" fill="none" stroke="currentColor">
          <path d="M6 12l10-5 10 5-10 5-10-5z" strokeWidth="1.5" />
          <path d="M6 17l10 5 10-5" strokeWidth="1.5" />
          <path d="M6 22l10 5 10-5" strokeWidth="1.5" />
        </svg>
      );
    case 'hex':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-white/80" fill="none" stroke="currentColor">
          <path d="M16 4l10 6v12l-10 6-10-6V10l10-6z" strokeWidth="1.5" />
          <circle cx="16" cy="16" r="3.5" strokeWidth="1.5" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-white/80" fill="none" stroke="currentColor">
          <ellipse cx="16" cy="16" rx="11" ry="5" transform="rotate(-25 16 16)" strokeWidth="1.5" />
          <ellipse cx="16" cy="16" rx="11" ry="5" transform="rotate(25 16 16)" strokeWidth="1.5" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-white/80" fill="none" stroke="currentColor">
          <path d="M16 5L27 25H5L16 5z" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16 5v20" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
      );
  }
}

export function LogoWall() {
  return (
    <section className="container-shell relative z-10 pt-28 sm:pt-40">
      <div className="mb-12">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white/45">
          Ecosystem
        </span>
        <h2 className="headline-lg mt-3 text-white">Organizations</h2>
      </div>

      <div className="grid grid-cols-2 border-l border-t border-white/[0.14] sm:grid-cols-3">
        {CLIENT_LOGOS.map((item) => (
          <div
            key={item.id}
            className="group relative flex min-h-[160px] flex-col justify-between border-b border-r border-white/[0.14] bg-white/[0.015] p-6 transition-colors hover:bg-white/[0.05] sm:p-8"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="opacity-70 transition-opacity group-hover:opacity-100">
                <MonochromeGlyph glyph={item.glyph} />
              </div>

              {item.caseStudySlug && (
                <Link
                  href={`/work/${item.caseStudySlug}`}
                  className="font-mono inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-white/[0.05] px-2.5 py-1 text-[10px] uppercase tracking-[0.06em] text-[#bcb8b8] transition hover:border-white hover:bg-white hover:text-[#0f0000]"
                >
                  <span>Case study</span>
                  <ArrowUpRight size={11} />
                </Link>
              )}
            </div>

            <div>
              <p className="text-base font-normal text-white sm:text-lg">{item.name}</p>
              <p className="font-mono mt-0.5 text-[11px] text-white/45">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
