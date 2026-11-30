'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';

const CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

export default function WorkArchivePage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="container-shell relative z-10 pb-12 pt-32 sm:pt-40">
      <Link
        href="/"
        className="font-mono inline-flex items-center gap-2 text-xs text-[#bcb8b8] transition-colors hover:text-white"
      >
        <ArrowLeft size={14} />
        <span>Back to home</span>
      </Link>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.14] pb-8">
        <div>
          <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-white/45">
            Archive ({PROJECTS.length})
          </span>
          <h1 className="headline-lg mt-3 text-white">Selected work</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`font-mono rounded-full border px-4 py-1.5 text-xs transition ${
                selectedCategory === cat
                  ? 'border-white bg-white text-[#0f0000]'
                  : 'border-white/[0.14] bg-white/[0.04] text-[#bcb8b8] hover:border-white/35 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0f0000] transition hover:border-white/35"
          >
            <div className="relative h-56 overflow-hidden border-b border-white/[0.14]">
              <div
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ background: project.gradient }}
              />
              <span className="font-mono absolute left-5 top-5 rounded-full border border-white/[0.14] bg-[#0f0000]/75 px-3 py-1 text-[11px] text-[#bcb8b8] backdrop-blur-md">
                {project.category}
              </span>
              <span className="font-mono absolute right-5 top-5 rounded-full border border-white/[0.14] bg-[#0f0000]/75 px-3 py-1 text-[11px] text-white backdrop-blur-md">
                {project.year}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-5 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-normal text-white">{project.title}</h2>
                  <p className="mt-2 text-sm font-light leading-relaxed text-[#bcb8b8]">
                    {project.summary}
                  </p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/[0.14] text-white transition group-hover:border-white group-hover:bg-white group-hover:text-[#0f0000]">
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-white/[0.1] pt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono rounded-full border border-white/[0.14] bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#bcb8b8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
