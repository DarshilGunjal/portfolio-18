'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '@/data/portfolio';

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="container-shell relative z-10 pt-28 sm:pt-40">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white/45">
            Testimonials
          </span>
          <h2 className="headline-lg mt-3 text-white">Kind words</h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono mr-2 text-xs text-[#bcb8b8]">
            {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.14] bg-white/[0.04] text-white transition hover:border-white hover:bg-white hover:text-[#0f0000]"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/[0.14] bg-white/[0.04] text-white transition hover:border-white hover:bg-white hover:text-[#0f0000]"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-8 sm:p-14">
        <blockquote
          key={current.id}
          className="text-[clamp(1.3rem,2.7vw,2.25rem)] font-light leading-[1.35] tracking-[-0.025em] text-white transition-opacity duration-500"
        >
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div className="mt-10 flex items-center gap-4 border-t border-white/[0.1] pt-6">
          <div className="font-mono grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/[0.05] text-xs font-medium text-white">
            {current.initials}
          </div>
          <div>
            <p className="text-sm font-normal text-white">{current.author}</p>
            <p className="font-mono text-xs text-white/50">
              {current.role} · {current.organization}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
