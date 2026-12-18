import { profile, stats, education } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "@/components/ui";
import { GraduationCap } from "lucide-react";

export function About() {
  return (
    <Section id="about">
      <SectionHeading index="01" eyebrow="About" title="Building software that businesses run on." />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-fg-muted">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
                <p className="text-2xl font-semibold tracking-tight text-fg">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-fg-subtle">{s.label}</p>
              </div>
            ))}
          </div>
          {education.map((e) => (
            <div key={e.role} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <GraduationCap className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-medium text-fg">{e.role}</p>
                <p className="mt-1 text-sm text-fg-muted">{e.org}</p>
                <p className="mt-1 font-mono text-xs text-fg-subtle">{e.period}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
