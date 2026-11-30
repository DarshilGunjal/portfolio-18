'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function WorkGrid() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-card-anim', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-bento',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="container-shell relative z-10 pt-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/3 h-64 w-96 -translate-x-1/2 rounded-full opacity-35 blur-[90px]"
        style={{ background: 'radial-gradient(circle, #ff1400 0%, transparent 72%)' }}
      />
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white/45">
            Selected work
          </span>
          <h2 className="headline-lg mt-3 text-white">Selected work</h2>
        </div>

        <Link
          href="/work"
          className="group inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-5 py-2.5 font-mono text-xs font-medium text-white transition hover:border-white/40 hover:bg-white hover:text-[#0f0000]"
        >
          <span className="roll-link">
            <span className="roll-link__inner">
              <span>Show all</span>
              <span className="roll-link__clone text-[#0f0000]" aria-hidden="true">
                Show all
              </span>
            </span>
          </span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {/* Asymmetrical Editorial Cards */}
      <div className="work-bento grid grid-cols-1 gap-5 md:grid-cols-12">
        {PROJECTS.map((project, idx) => {
          const spanClass =
            idx === 0
              ? 'md:col-span-7'
              : idx === 1
                ? 'md:col-span-5'
                : 'md:col-span-12';

          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`work-card-anim ember-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0f0000] transition-colors duration-300 ${spanClass}`}
            >
              {/* Monochrome Architectural Preview Surface */}
              <div className="relative h-60 w-full overflow-hidden border-b border-white/[0.14] sm:h-80">
                <div
                  className="flex h-full w-full items-center justify-center p-8 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  style={{ background: project.gradient }}
                >
                  {/* Minimal UI Wireframe Preview */}
                  <div className="w-full max-w-md rounded-xl border border-white/[0.14] bg-black/45 p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between border-b border-white/[0.1] pb-3">
                      <span className="font-mono text-[11px] text-[#bcb8b8]">
                        {project.client}
                      </span>
                      <span className="font-mono text-[11px] text-white/45">{project.year}</span>
                    </div>
                    <div className="mt-4 space-y-2.5">
                      <div className="h-2.5 w-3/4 rounded-full bg-white/25" />
                      <div className="h-2 w-1/2 rounded-full bg-white/10" />
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-2"
                        >
                          <p className="font-mono text-[10px] text-white/45">{m.label}</p>
                          <p className="mt-0.5 text-xs font-normal text-white">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Top Overlay Tags */}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span className="font-mono rounded-full border border-white/[0.14] bg-[#0f0000]/75 px-3 py-1 text-[11px] text-[#bcb8b8] backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="font-mono rounded-full border border-white/[0.14] bg-[#0f0000]/75 px-3 py-1 text-[11px] text-white backdrop-blur-md">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-[16px] font-light leading-relaxed text-[#bcb8b8]">
                      {project.summary}
                    </p>
                  </div>

                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/[0.14] text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#0f0000]">
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-white/[0.1] pt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono rounded-full border border-white/[0.14] bg-white/[0.04] px-3 py-1 text-[11px] text-[#bcb8b8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
