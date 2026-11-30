'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CONFIG, SKILL_GROUPS } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="container-shell relative z-10 pt-28 sm:pt-40">
      <div className="mb-12">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white/45">
          About
        </span>
        <h2 className="headline-lg mt-3 text-white">About</h2>
      </div>

      {/* Editorial Two-Column Split */}
      <div className="grid grid-cols-1 gap-10 border-t border-white/[0.14] pt-10 lg:grid-cols-12 lg:gap-16">
        <div className="about-reveal lg:col-span-5">
          <p className="text-[clamp(1.4rem,2.4vw,2rem)] font-light leading-[1.3] tracking-[-0.025em] text-white">
            I&apos;m {PORTFOLIO_CONFIG.ownerName}, building AI-native software, autonomous n8n
            pipelines, and quantitative alpha models from first principles.
          </p>
        </div>

        <div className="about-reveal flex flex-col gap-5 text-[18px] font-light leading-[1.6] text-[#bcb8b8] lg:col-span-7">
          <p>
            My work spans full-stack engineering (HTML, CSS, JavaScript, TypeScript, Python, SQL),
            generative AI systems (LLMs, LMMs, prompt engineering, RAG), and workflow automation in
            n8n—turning open-ended product research into fast, reliable products like Suraag.ai,
            OpsWeave, and Quickbites.
          </p>
          <p>
            Beyond product software, I trade quantitatively and generate systematic alphas. In
            developer communities, I serve as a core member of NST SDC, contribute to open-source
            organizations, organize hackathons like Hacktoberfest, and practice stage craft in the
            Orators Club (public speaking) and Ensemble Club (theater).
          </p>
        </div>
      </div>

      {/* Monochrome 2x2 Skills Matrix */}
      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.index}
            className="about-reveal ember-card rounded-2xl border border-white/[0.14] bg-white/[0.02] p-6"
          >
            <div className="mb-4 flex items-baseline gap-3">
              <span className="font-mono text-xs text-white/45">{group.index}</span>
              <h3 className="text-lg font-normal text-white">{group.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="font-mono rounded-full border border-white/[0.14] bg-white/[0.04] px-3 py-1.5 text-xs text-[#bcb8b8] transition hover:border-white/40 hover:bg-white/[0.16] hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
