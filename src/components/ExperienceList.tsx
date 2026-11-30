'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES, FREELANCE_TAGS } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceList() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-row-anim', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="container-shell relative z-10 pt-28 sm:pt-40">
      <div className="mb-12">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white/45">
          Experience
        </span>
        <h2 className="headline-lg mt-3 text-white">Experience</h2>
      </div>

      {/* Tabular Rows */}
      <div className="border-t border-white/[0.14]">
        {EXPERIENCES.map((row) => (
          <div
            key={row.id}
            className="exp-row-anim group grid grid-cols-1 items-center gap-4 border-b border-white/[0.14] px-2 py-6 transition-all duration-300 hover:bg-white/[0.04] hover:px-5 md:grid-cols-12"
          >
            {/* Company Logo Slot + Name */}
            <div className="flex items-center gap-4 md:col-span-5">
              <div className="font-mono grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.14] bg-white/[0.05] text-xs font-medium text-white transition-colors group-hover:border-white/40 group-hover:bg-white group-hover:text-[#0f0000]">
                {row.monogram}
              </div>
              <div>
                <h3 className="text-base font-normal text-white sm:text-lg">{row.organization}</h3>
                <p className="text-xs text-[#bcb8b8]">{row.location}</p>
              </div>
            </div>

            {/* Role */}
            <div className="text-[16px] font-light text-[#bcb8b8] md:col-span-4">{row.role}</div>

            {/* Date Range */}
            <div className="font-mono text-xs text-white/55 md:col-span-3 md:text-right">
              {row.period}
            </div>
          </div>
        ))}
      </div>

      {/* Inline Freelance Tag Strip */}
      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.14] bg-white/[0.02] px-5 py-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-white/45">
          Freelance &amp; Advisory:
        </span>
        <div className="flex flex-wrap gap-2">
          {FREELANCE_TAGS.map((tag) => (
            <span
              key={tag}
              className="font-mono rounded-full border border-white/[0.14] bg-white/[0.04] px-3 py-1 text-xs text-[#bcb8b8]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
