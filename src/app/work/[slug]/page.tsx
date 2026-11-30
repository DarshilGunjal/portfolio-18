import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) {
    notFound();
  }

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className="container-shell relative z-10 pb-12 pt-32 sm:pt-40">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/work"
          className="font-mono inline-flex items-center gap-2 text-xs text-[#bcb8b8] transition-colors hover:text-white"
        >
          <ArrowLeft size={14} />
          <span>All projects</span>
        </Link>

        <span className="font-mono text-xs text-white/50">
          {project.index} / {project.category} / {project.year}
        </span>
      </div>

      {/* Case Study Hero Banner */}
      <div
        className="mt-8 rounded-2xl border border-white/[0.14] p-7 sm:p-14"
        style={{ background: project.gradient }}
      >
        <span className="font-mono text-xs uppercase tracking-[0.06em] text-white/55">
          {project.client}
        </span>
        <h1 className="headline-lg mt-3 text-white">{project.title}</h1>
        <p className="mt-5 max-w-[58ch] text-[18px] font-light leading-relaxed text-[#bcb8b8]">
          {project.summary}
        </p>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-[#0f0000] transition hover:bg-white/90"
          >
            <span>Open Live Deployment</span>
            <ArrowUpRight size={14} />
          </a>
        )}
      </div>

      {/* Metrics & Deliverables Split */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-white/45">
              01 / The Challenge
            </h2>
            <p className="mt-3 text-[17px] font-light leading-relaxed text-[#bcb8b8]">
              {project.problem}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-white/45">
              02 / Architecture &amp; Execution
            </h2>
            <p className="mt-3 text-[17px] font-light leading-relaxed text-[#bcb8b8]">
              {project.solution}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-white/45">
              03 / Deliverables
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="font-mono rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#bcb8b8]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/45">
              Role
            </span>
            <p className="mt-1.5 text-base font-normal text-white">{project.role}</p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="flex items-baseline justify-between rounded-xl border border-white/[0.14] bg-white/[0.02] px-5 py-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.06em] text-white/50">
                  {m.label}
                </span>
                <span className="text-lg font-normal text-white">{m.value}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Next Project Link */}
      <div className="mt-16 border-t border-white/[0.14] pt-8">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group flex items-center justify-between rounded-2xl border border-white/[0.14] bg-white/[0.02] p-6 transition hover:border-white/35 hover:bg-white/[0.04]"
        >
          <div>
            <span className="font-mono text-xs text-white/45">NEXT CASE STUDY</span>
            <p className="mt-1 text-2xl font-light text-white">{nextProject.title}</p>
          </div>
          <ArrowRight
            size={20}
            className="text-[#bcb8b8] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white"
          />
        </Link>
      </div>
    </article>
  );
}
