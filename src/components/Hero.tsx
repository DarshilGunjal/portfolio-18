'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const [clock, setClock] = useState('--:--');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: PORTFOLIO_CONFIG.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setClock(formatted);
      } catch {
        setClock('00:00');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 10000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-word-anim', {
        y: 42,
        opacity: 0,
        duration: 1.15,
        ease: 'power4.out',
        delay: 0.1,
      });

      gsap.from('.hero-meta-anim', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.25,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0f0000]"
    >
      {/* Fiery Crimson-Red Top Atmospheric Gradient melting into #0f0000 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Main vivid crimson top wash */}
        <div
          className="crimson-aura absolute -left-[15%] -top-[18%] h-[82vh] w-[130%]"
          style={{
            background:
              'radial-gradient(ellipse 68% 62% at 52% 24%, #ff1400 0%, #ef0b00 34%, #b30300 58%, rgba(15, 0, 0, 0) 84%)',
            filter: 'blur(38px)',
          }}
        />
        {/* Organic diagonal shadow cut on bottom-left / bottom-center */}
        <div
          className="absolute -bottom-[12%] -left-[10%] h-[52vh] w-[85%]"
          style={{
            background:
              'radial-gradient(ellipse 65% 70% at 30% 75%, #0f0000 35%, rgba(15, 0, 0, 0.85) 62%, transparent 90%)',
            filter: 'blur(26px)',
          }}
        />
        {/* Bottom peeking red horizon glow matching melon.studio */}
        <div
          className="absolute -bottom-[140px] left-[22%] h-[200px] w-[420px] rounded-full opacity-90"
          style={{
            background: 'radial-gradient(circle, #ff1600 0%, #c70800 50%, transparent 78%)',
            filter: 'blur(42px)',
          }}
        />
      </div>

      {/* Top Spacer for Fixed Header */}
      <div className="h-20 sm:h-24" />

      {/* Giant Edge-to-Edge Faded Blackletter Wordmark */}
      <div className="hero-word-anim relative z-10 flex w-full select-none items-center justify-center overflow-hidden px-1 py-2">
        <h1
          aria-label="darshil"
          className="font-blackletter hero-wordmark-fill whitespace-nowrap text-center text-[29vw] leading-[0.82] tracking-[-0.03em] sm:text-[27.5vw] lg:text-[26vw]"
        >
          darshil
        </h1>
      </div>

      {/* Hero Lower Split: Tagline Left + Timezone & Status Right */}
      <div className="container-shell hero-meta-anim relative z-10 flex flex-col justify-between gap-6 pb-24 pt-6 sm:flex-row sm:items-end sm:pb-20">
        <p className="max-w-[26ch] text-[clamp(1.45rem,2.55vw,2.25rem)] font-light leading-[1.15] tracking-[-0.025em] text-white">
          I design and build AI products
          <br />
          and digital systems.
        </p>

        <div className="flex flex-col items-start gap-1 text-left sm:items-end sm:text-right">
          <p className="font-mono text-[12px] font-normal text-white/70">
            {clock} {PORTFOLIO_CONFIG.utcLabel} {PORTFOLIO_CONFIG.location}
          </p>
          <div className="inline-flex items-center gap-2 text-[13px] font-normal text-white">
            <span className="status-beacon" aria-hidden="true" />
            <span>{PORTFOLIO_CONFIG.availability}.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
