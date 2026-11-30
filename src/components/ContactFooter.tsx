'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Check, Cookie, Disc3, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [liveClock, setLiveClock] = useState('--:--:--');
  const [cookieDrawerOpen, setCookieDrawerOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    const updateClock = () => {
      try {
        const t = new Intl.DateTimeFormat('en-GB', {
          timeZone: PORTFOLIO_CONFIG.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setLiveClock(`${t} ${PORTFOLIO_CONFIG.utcLabel} ${PORTFOLIO_CONFIG.cityLabel}`);
      } catch {
        setLiveClock(PORTFOLIO_CONFIG.utcLabel);
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const emailChars = PORTFOLIO_CONFIG.email.split('');

  return (
    <footer id="contact" className="container-shell relative z-10 pb-10 pt-28 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-[460px] -translate-x-1/2 rounded-full opacity-35 blur-[95px]"
        style={{ background: 'radial-gradient(circle, #ff1400 0%, transparent 72%)' }}
      />
      {/* Oversized Interactive Email Display */}
      <div className="border-t border-white/[0.14] pt-14">
        <span className="font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white/45">
          Get in touch
        </span>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="group mt-5 block w-full text-left focus:outline-none"
          aria-label={`Copy email ${PORTFOLIO_CONFIG.email}`}
        >
          <span className="block break-all text-[clamp(1.65rem,5.4vw,5.15rem)] font-light leading-[1] tracking-[-0.04em] text-white">
            {emailChars.map((char, idx) => (
              <span
                key={idx}
                className="inline-block transition-all duration-300 group-hover:-translate-y-1.5 group-hover:text-[#bcb8b8]"
                style={{ transitionDelay: `${idx * 14}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
          <span className="font-mono mt-4 inline-flex items-center gap-2 text-xs text-white/55 transition-colors group-hover:text-white">
            {copied ? (
              <>
                <Check size={13} className="text-white" />
                <span className="text-white">Copied to clipboard</span>
              </>
            ) : (
              <span>Click email to copy · {PORTFOLIO_CONFIG.availability}</span>
            )}
          </span>
        </button>
      </div>

      {/* Live Listening & Reading Status Widget */}
      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-white/[0.14] bg-white/[0.02] p-5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.14] bg-white/[0.05] text-white">
            <Disc3 size={18} className="animate-spin [animation-duration:8s]" />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/45">
              {PORTFOLIO_CONFIG.listening.status}
            </span>
            <p className="mt-0.5 text-sm font-normal text-white">
              {PORTFOLIO_CONFIG.listening.artist} — {PORTFOLIO_CONFIG.listening.track}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-white/[0.14] bg-white/[0.02] p-5">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.14] bg-white/[0.05] text-white">
            <BookOpen size={18} />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/45">
              {PORTFOLIO_CONFIG.reading.status}
            </span>
            <p className="mt-0.5 text-sm font-normal text-white">
              {PORTFOLIO_CONFIG.reading.title}{' '}
              <span className="text-[#bcb8b8]">({PORTFOLIO_CONFIG.reading.author})</span>
            </p>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Bar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.14] pt-6 font-mono text-xs text-white/55">
        <div className="flex flex-wrap items-center gap-4">
          <span>
            © {new Date().getFullYear()} {PORTFOLIO_CONFIG.studioTitle}
          </span>
          <span className="hidden text-white/25 sm:inline">|</span>
          <span>{liveClock}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {PORTFOLIO_CONFIG.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              {s.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setCookieDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 text-white/55 transition-colors hover:text-white"
          >
            <Cookie size={13} />
            <span>Cookie Preferences</span>
          </button>
        </div>
      </div>

      {/* Click-to-copy Toast */}
      {copied && (
        <div
          role="status"
          className="font-mono fixed bottom-6 right-6 z-[600] flex items-center gap-2 rounded-full border border-white/30 bg-white px-4 py-2.5 text-xs font-medium text-[#0f0000] shadow-xl"
        >
          <Check size={14} />
          <span>Copied {PORTFOLIO_CONFIG.email}</span>
        </div>
      )}

      {/* Cookie Preferences Drawer */}
      {cookieDrawerOpen && (
        <div
          className="fixed inset-0 z-[700] flex items-end justify-end bg-black/65 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setCookieDrawerOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/20 bg-[#0f0000] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.14] pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-white">
                Cookie Preferences
              </span>
              <button
                type="button"
                onClick={() => setCookieDrawerOpen(false)}
                className="rounded-full border border-white/[0.14] p-1.5 text-white/70 hover:text-white"
                aria-label="Close cookie preferences"
              >
                <X size={14} />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-[#bcb8b8]">
              <div className="flex items-center justify-between rounded-xl border border-white/[0.12] bg-white/[0.03] p-4">
                <div>
                  <p className="font-normal text-white">Essential Storage</p>
                  <p className="text-xs text-white/50">Required for theme and layout preferences.</p>
                </div>
                <span className="font-mono text-xs text-white">Always on</span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.12] bg-white/[0.03] p-4">
                <div>
                  <p className="font-normal text-white">Performance Telemetry</p>
                  <p className="text-xs text-white/50">Anonymous page-transition timings.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAnalyticsEnabled((v) => !v)}
                  className={`font-mono rounded-full border px-3 py-1 text-xs transition ${
                    analyticsEnabled
                      ? 'border-white bg-white text-[#0f0000]'
                      : 'border-white/[0.14] bg-white/5 text-white/55'
                  }`}
                >
                  {analyticsEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCookieDrawerOpen(false)}
              className="font-mono mt-6 w-full rounded-full bg-white py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[#0f0000] transition hover:bg-white/90"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
