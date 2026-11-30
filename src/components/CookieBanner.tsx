'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const COOKIE_KEY = 'darshil_studio_cookie_consent';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // Ignore storage error
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-[400] max-w-[540px] border border-white/20 bg-[#0f0000]/80 px-4 py-3 backdrop-blur-md sm:bottom-6 sm:left-8 sm:right-auto"
    >
      <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#bcb8b8] sm:gap-3.5">
        <span className="text-white/85">Analytics cookies, only if you agree.</span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="rounded-full bg-white px-3.5 py-1 text-[12px] font-medium text-[#0f0000] transition hover:bg-white/90"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => handleChoice('declined')}
            className="rounded-full border border-white/25 px-3.5 py-1 text-[12px] font-normal text-white transition hover:border-white/50 hover:bg-white/10"
          >
            Decline
          </button>
          <Link
            href="/#contact"
            className="pl-1 text-[12px] text-white/65 transition hover:text-white"
          >
            Cookie policy
          </Link>
        </div>
      </div>
    </div>
  );
}
