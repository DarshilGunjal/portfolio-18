'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ARTICLES, PROJECTS } from '@/data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'work', count: PROJECTS.length, href: '/work' },
    { label: 'experience', href: '/#experience' },
    { label: 'articles', count: ARTICLES.length, href: '/#articles' },
    { label: 'about', href: '/#about' },
    { label: 'contact', href: '/#contact' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.12] bg-[#0f0000]/80 py-3.5 backdrop-blur-md'
          : 'border-b border-transparent py-5 sm:py-6'
      }`}
    >
      <div className="container-shell flex items-start justify-between gap-4">
        {/* Stacked Blackletter Logo Mark matching melon.studio */}
        <Link
          href="/"
          className="font-blackletter group inline-flex flex-col leading-[0.76] tracking-[-0.01em] text-white transition-opacity hover:opacity-85"
        >
          <span className="text-[24px] sm:text-[27px]">darshil.</span>
          <span className="pl-2 text-[24px] sm:text-[27px]">studio</span>
        </Link>

        {/* Right-aligned Navigation with Superscript Counters */}
        <nav
          className="flex flex-wrap items-center justify-end gap-5 pt-1 sm:gap-8 md:gap-10"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative inline-flex items-start gap-0.5 text-[14px] font-normal text-white/90 transition-colors hover:text-white sm:text-[15px]"
            >
              <span className="roll-link">
                <span className="roll-link__inner">
                  <span>{item.label}</span>
                  <span className="roll-link__clone text-white" aria-hidden="true">
                    {item.label}
                  </span>
                </span>
              </span>
              {typeof item.count === 'number' && (
                <sup className="font-mono -mt-0.5 text-[10px] font-normal text-white/75">
                  ({item.count})
                </sup>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
