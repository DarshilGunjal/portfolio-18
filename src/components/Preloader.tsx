'use client';

import { useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 20) + 12;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(() => setDone(true), 420);
        }, 120);
      } else {
        setProgress(current);
      }
    }, 35);

    return () => window.clearInterval(interval);
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#0f0000] transition-opacity duration-400 ${
        exiting ? 'preloader-exit' : ''
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex w-[min(320px,84vw)] flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-sm font-normal text-white">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff1e1e]" />
            <span>{PORTFOLIO_CONFIG.studioTitle}</span>
          </div>
          <span className="font-mono text-xs text-[#bcb8b8]">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>

        <div className="h-px w-full overflow-hidden bg-white/15">
          <div
            className="h-full bg-white transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
