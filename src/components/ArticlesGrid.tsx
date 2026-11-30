'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, X } from 'lucide-react';
import { ARTICLES, type Article } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function ArticlesGrid() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.article-card-anim', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.articles-grid-wrap',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle]);

  return (
    <section id="articles" ref={sectionRef} className="container-shell relative z-10 pt-28 sm:pt-40">
      <div className="mb-12">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white/45">
          Insights
        </span>
        <h2 className="headline-lg mt-3 text-white">Articles</h2>
      </div>

      <div className="articles-grid-wrap grid grid-cols-1 gap-5 md:grid-cols-3">
        {ARTICLES.map((article) => (
          <button
            key={article.slug}
            type="button"
            onClick={() => setActiveArticle(article)}
            className="article-card-anim ember-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0f0000] text-left"
          >
            {/* Cover Thumbnail with Hover Scale */}
            <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.14]">
              <div
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ background: article.gradient }}
              />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="font-mono rounded-full border border-white/[0.14] bg-[#0f0000]/75 px-3 py-1 text-[11px] text-[#bcb8b8] backdrop-blur-md">
                  {article.category}
                </span>
                <span className="font-mono text-[11px] text-white/75">{article.readTime}</span>
              </div>
              <span className="font-mono absolute bottom-3 left-4 text-xs text-white/55">
                {article.date}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-5 p-6">
              <div>
                <h3 className="text-lg font-normal leading-snug text-white transition-colors group-hover:text-[#bcb8b8]">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#bcb8b8]">
                  {article.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.1] pt-4 font-mono text-xs text-white/55 group-hover:text-white">
                <span>Read article</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[500] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/25 bg-[#0f0000] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-xs text-white/55">
                {activeArticle.index} · {activeArticle.category} · {activeArticle.date}
              </span>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-xs text-white hover:bg-white hover:text-[#0f0000]"
              >
                <X size={14} />
                <span>ESC</span>
              </button>
            </div>

            <span className="font-mono text-xs text-[#bcb8b8]">{activeArticle.readTime}</span>
            <h3 className="mt-2 text-2xl font-light tracking-[-0.02em] text-white sm:text-3xl">
              {activeArticle.title}
            </h3>
            <p className="mt-3 text-base font-light leading-relaxed text-[#bcb8b8]">
              {activeArticle.excerpt}
            </p>
            <div className="my-6 h-px bg-white/[0.14]" />
            <div className="space-y-4 text-[16px] font-light leading-relaxed text-[#bcb8b8]">
              {activeArticle.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
