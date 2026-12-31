"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PROJECTS, projectSlug, type ProjectCat } from "@/lib/profile";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/BrandIcons";

const FILTERS: ("All" | ProjectCat)[] = ["All", "AI & ML", "Data & Dashboards", "Web"];
const CAT_COLOR: Record<ProjectCat, string> = { "AI & ML": "#2b7a9b", "Data & Dashboards": "#b5623a", Web: "#7a5bb0" };

/** Cards that take two columns, so the ten projects fill the three-column grid evenly. */
const WIDE = new Set([0, 6]);

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = PROJECTS.filter((p) => filter === "All" || p.cat === filter);

  return (
    <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects"
          title={<>Things I&apos;ve built. <span className="text-muted">Some run factories.</span></>}
          sub="AI systems, ML models, production dashboards and websites, from experiments to code running in production."
        />

        <div role="tablist" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const count = f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === f).length;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${filter === f ? "border-accent bg-accent text-bg" : "border-line bg-surface text-muted hover:text-text"}`}
              >
                {f} <span className="ml-1 text-xs opacity-80">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 70} as="article" className={filter === "All" && WIDE.has(i) ? "lg:col-span-2" : ""}>
              <div
                className="soft-card flex h-full flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full px-3 py-1 text-xs font-medium" style={{ color: CAT_COLOR[p.cat], background: `${CAT_COLOR[p.cat]}14` }}>{p.cat}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold leading-snug">
                  <Link href={`/projects/${projectSlug(p)}`} className="hover:text-accent">{p.title}</Link>
                </h3>
                {p.badge && <p className="mt-1.5 text-sm font-medium text-accent">{p.badge}</p>}
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-4 flex-1 space-y-1.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm text-text/80">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-muted">{t}</span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                  <Link href={`/projects/${projectSlug(p)}`} className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm hover:border-accent hover:text-accent">
                    Case study <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-bg">
                        Live site <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm hover:border-accent hover:text-accent">
                        <GithubIcon className="h-3.5 w-3.5" /> Code
                      </a>
                    )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
