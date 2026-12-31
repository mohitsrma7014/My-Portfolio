import { Bot, Code2, Database, LineChart } from "lucide-react";
import { SKILLS } from "@/lib/profile";
import { Reveal, SectionHeading } from "@/components/ui/primitives";

const ICONS = [Bot, Code2, Database, LineChart];

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Skills" title={<>The toolkit. <span className="text-muted">Sharpened on real problems.</span></>} />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {SKILLS.map((g, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <Reveal key={g.group} delay={(i % 2) * 80} className="soft-card rounded-3xl p-6 sm:p-8">
                <h3 className="flex items-center gap-3 font-display text-lg font-semibold">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-surface-2 text-accent"><Icon className="h-5 w-5" /></span>
                  {g.group}
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {g.items.map((s) => (
                    <li key={s.name} className="flex flex-wrap items-baseline justify-between gap-x-4">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-sm text-muted">{s.note}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
