import { PROFILE, STATS, STACK_MARQUEE } from "@/lib/profile";
import { Reveal, SectionHeading } from "@/components/ui/primitives";
import { ScrollWords } from "@/components/ui/ScrollWords";

export function Marquee() {
  const items = [...STACK_MARQUEE, ...STACK_MARQUEE];
  return (
    <div className="relative overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-3 whitespace-nowrap">
        {items.map((m, i) => (
          <span key={i} className="rounded-full bg-surface px-5 py-2.5 text-sm font-medium text-muted">{m}</span>
        ))}
      </div>
    </div>
  );
}

function Code() {
  const k = "text-[#7a5bb0]", s = "text-accent", n = "text-[#b5623a]", c = "text-muted";
  return (
    <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
      <code>
        <span className={c}># about.py</span>{"\n"}
        <span className={k}>class</span> <span className="text-[#2b7a9b]">MohitSharma</span>:{"\n"}
        {"    "}role     = <span className={s}>&quot;Software Developer&quot;</span>{"\n"}
        {"    "}based_in = <span className={s}>&quot;Alwar, Rajasthan 🇮🇳&quot;</span>{"\n"}
        {"    "}works_at = <span className={s}>&quot;Daikin&quot;</span>{"\n"}
        {"    "}stack    = [<span className={s}>&quot;Python&quot;</span>, <span className={s}>&quot;Django&quot;</span>, <span className={s}>&quot;React&quot;</span>, <span className={s}>&quot;SQL&quot;</span>]{"\n"}
        {"    "}years_shipping = <span className={n}>3</span>{"\n\n"}
        {"    "}<span className={k}>def</span> <span className="text-[#2b7a9b]">solve</span>(self, problem):{"\n"}
        {"        "}data  = self.<span className="text-[#2b7a9b]">understand</span>(problem){"\n"}
        {"        "}model = self.<span className="text-[#2b7a9b]">build</span>(data){"\n"}
        {"        "}<span className={k}>return</span> self.<span className="text-[#2b7a9b]">ship</span>(model)  <span className={c}># to production ✓</span>
      </code>
    </pre>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="About me" title={<>Engineer by training. <span className="text-muted">Software developer by choice.</span></>} />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-text/85">{PROFILE.summary}</p>
            <p className="mt-4 leading-relaxed text-muted">
              My background in mechanical engineering means I understand the shop floor as well as the database. I&apos;ve put
              ERP modules and dashboards into real factories, wired GPT into customer-support workflows, and I now work on
              MES software at <span className="text-text">Daikin</span>.
            </p>
          </Reveal>
          <Reveal delay={100} className="h-fit overflow-hidden rounded-3xl soft-card lg:col-span-6">
            <div className="flex items-center gap-2 border-b border-line px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#eaa79a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ecd08c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#9bcfae]" />
              <span className="ml-2 font-mono text-xs text-muted">about.py</span>
            </div>
            <Code />
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="rounded-3xl soft-card p-5 sm:p-7">
              <p className="font-display text-4xl font-semibold tracking-tight text-accent sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Direction() {
  const { title, text, steps } = PROFILE.direction;
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="What's next" title={title} sub={text} />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {steps.map((s, i) => {
            const next = i === steps.length - 1;
            return (
              <Reveal as="li" key={s.title} delay={i * 80} className={`rounded-3xl p-6 ${next ? "border border-dashed border-accent/50" : "soft-card"}`}>
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className={`mt-1.5 text-sm ${next ? "font-medium text-accent" : "text-muted"}`}>{s.note}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="px-3 sm:px-4">
      <div className="mx-auto max-w-[1240px] rounded-[2rem] bg-surface-2 px-6 py-14 sm:rounded-[2.5rem] sm:px-16 sm:py-20">
        <p className="mb-6 text-sm font-medium text-accent">How I work</p>
        <ScrollWords
          className="max-w-4xl font-display text-2xl font-medium leading-[1.4] tracking-tight sm:text-4xl sm:leading-[1.35]"
          text="A model in a notebook helps no one. I care about the last mile — clean data, honest metrics, and systems that real people use every day on the shop floor, in the office and on their phones."
        />
      </div>
    </section>
  );
}
