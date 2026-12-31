"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { PROFILE } from "@/lib/profile";
import { AvatarCard } from "@/components/three/AvatarCard";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { useShell } from "@/components/layout/Shell";

const WORDS = ["MES & ERP systems", "live dashboards", "quality traceability", "AI assistants", "automation"];

export function Hero() {
  const { scrollTo } = useShell();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % WORDS.length), 3600);
    return () => clearInterval(t);
  }, []);

  const iconLink = "rounded-full bg-surface p-3 text-muted transition-colors hover:text-accent";

  return (
    <section id="top" className="px-3 pt-24 sm:px-4 sm:pt-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 rounded-[2rem] bg-surface-2 p-6 sm:rounded-[2.5rem] sm:p-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:p-16">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full bg-surface px-4 py-2 text-sm font-medium text-accent">
            <span className="relative inline-block h-2 w-2 rounded-full bg-accent text-accent pulse-dot" />
            {PROFILE.availability}
          </p>
          <h1 className="mt-6 font-display font-semibold tracking-tight">
            <span className="block text-5xl leading-[1.08] sm:text-6xl lg:text-7xl">
              Hi, I&apos;m <span className="text-accent">{PROFILE.firstName}</span>
            </span>
            <span className="mt-4 block text-xl font-medium tracking-normal text-text/90 sm:text-2xl">
              <span className="sr-only">{PROFILE.name} — </span>
              {PROFILE.role}
            </span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            I build{" "}
            <span key={WORDS[i]} className="inline-block font-medium text-accent animate-[wordIn_0.6s_cubic-bezier(.2,.7,.2,1)]">
              {WORDS[i]}
            </span>
            <br />
            with Python, Django and React.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" /> {PROFILE.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-[#0f4f43]"
            >
              See my work <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={PROFILE.resume}
              download
              className="inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:text-accent"
            >
              <Download className="h-4 w-4" /> Download résumé
            </a>
            <a href={PROFILE.social.github} target="_blank" rel="me noopener noreferrer" aria-label="Mohit Sharma on GitHub" className={iconLink}>
              <GithubIcon />
            </a>
            <a href={PROFILE.social.linkedin} target="_blank" rel="me noopener noreferrer" aria-label="Mohit Sharma on LinkedIn" className={iconLink}>
              <LinkedinIcon />
            </a>
          </div>
        </div>
        <AvatarCard />
      </div>
    </section>
  );
}
