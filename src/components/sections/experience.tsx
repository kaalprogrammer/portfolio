import { experience } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "@/components/ui";

export function Experience() {
  return (
    <Section id="experience" subtle>
      <SectionHeading index="04" eyebrow="Experience" title="Where I've worked" />

      <ol className="relative ml-2 border-l border-border">
        {experience.map((job, i) => (
          <li key={job.role + job.org} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span
              className={`absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 ${
                job.current ? "border-accent bg-accent" : "border-border bg-bg"
              }`}
              aria-hidden="true"
            >
              {job.current && <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50" />}
            </span>
            <Reveal delay={i * 0.06}>
              <div className="grid gap-2 sm:grid-cols-[200px_1fr] sm:gap-8">
                <p className="font-mono text-sm text-fg-subtle">{job.period}</p>
                <div>
                  <h3 className="text-xl font-semibold text-fg">
                    {job.role}
                    {job.current && (
                      <span className="ml-3 rounded-full bg-accent-soft px-2.5 py-0.5 align-middle font-mono text-xs font-normal text-accent">
                        now
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 font-medium text-accent">{job.org}</p>
                  {job.points.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex gap-3 leading-relaxed text-fg-muted">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-fg-subtle" aria-hidden="true" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
