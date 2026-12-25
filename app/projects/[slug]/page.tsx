import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/portfolio/navbar";
import { ContactFooter } from "@/components/portfolio/contact-footer";
import { projects, getProject } from "@/lib/projects-data";
import type { Metadata } from "next";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Pham Minh Tuan`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      <main>
        <section className="border-b border-white/10 bg-[#09090b] py-14 lg:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to selected work
            </Link>

            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-[#e5222d]">
              {project.meta}
            </p>
            <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-sm border border-[#e5222d]/40 bg-[#e5222d]/15 px-2.5 py-1 font-mono text-xs font-medium text-[#e5222d]">
                Severity: {project.severity}
              </span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-5xl space-y-12 px-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                { label: "Signal", value: project.signal },
                { label: "Environment", value: project.environment },
                { label: "Outcome", value: project.outcome },
              ].map((item) => (
                <div key={item.label} className="rounded-md border border-white/10 bg-[#111114] p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#e5222d]">
                    {item.label}
                  </span>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-zinc-200">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white">
                Engineering &amp; Detection Flow
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                  { step: "01", title: "Observe", body: project.detectionLogic.observe },
                  { step: "02", title: "Investigate", body: project.detectionLogic.investigate },
                  { step: "03", title: "Respond", body: project.detectionLogic.respond },
                ].map((item) => (
                  <div key={item.step} className="rounded-md border border-white/10 bg-[#111114] p-6">
                    <span className="font-mono text-xs text-[#e5222d]">{item.step}</span>
                    <h3 className="mt-2 font-display text-xl font-bold uppercase text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-white/10 bg-[#111114] p-6 sm:p-8">
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white">
                Case Study
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#e5222d]">
                      Problem
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {project.caseStudy.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#e5222d]">
                      Environment
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.caseStudy.environment.map((e) => (
                        <span
                          key={e}
                          className="rounded-sm border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300"
                        >
                          {e}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#e5222d]">
                      Actions
                    </h3>
                    <ul className="mt-2 space-y-2.5">
                      {project.caseStudy.actions.map((a) => (
                        <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e5222d]" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#e5222d]">
                      Result
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {project.caseStudy.result}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#e5222d]">
                      Key Takeaway
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {project.caseStudy.learned}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-md border border-white/10 bg-[#111114] p-6 lg:col-span-4">
                <h2 className="font-display text-2xl font-bold uppercase text-white">Impact</h2>
                <ul className="mt-4 space-y-3">
                  {project.impact.map((i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e5222d]" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-white/10 bg-[#111114] p-6 lg:col-span-8">
                <h2 className="font-display text-2xl font-bold uppercase text-white">
                  Implementation Details
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.details.map((d) => (
                    <li key={d} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.source && (
              <div>
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#e5222d] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#c81d27]"
                >
                  View source on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </section>
      </main>

      <ContactFooter />
    </div>
  );
}
