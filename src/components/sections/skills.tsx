import { Boxes, Database, LayoutTemplate, Server, Check } from "lucide-react";
import { odooExpertise, skillGroups } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "@/components/ui";

const icons = {
  boxes: Boxes,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
} as const;

export function Skills() {
  return (
    <Section id="skills" subtle>
      <SectionHeading
        index="02"
        eyebrow="Skills"
        title="Technical arsenal"
        description="From database schema to pixel-level UI: the tools I use to ship complete products."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon as keyof typeof icons] ?? Boxes;
          return (
            <Reveal key={g.title} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-accent/50">
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-fg">{g.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-bg px-3.5 py-1.5 text-sm text-fg-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.1} className="mt-5">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
          <p className="font-mono text-sm text-accent">Specialisation</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-fg">Odoo expertise</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {odooExpertise.map((e) => (
              <li key={e.title} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-medium text-fg">{e.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-fg-muted">{e.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
