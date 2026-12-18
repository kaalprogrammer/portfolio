"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, profile, type Project } from "@/data/portfolio";
import { Section, SectionHeading } from "@/components/ui";
import { GithubIcon } from "@/components/icons";

const filters = ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as const;

function ProjectCard({ p, wide }: { p: Project; wide?: boolean }) {
  const initials = p.title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  const caseStudy = p.slug ? `/projects/${p.slug}` : undefined;

  const cover = (
    <div className={`relative overflow-hidden border-border bg-bg-subtle border-b ${wide ? "aspect-[16/10] lg:aspect-[16/8]" : "aspect-[16/10]"}`}>
      {p.image ? (
        <Image
          src={p.image}
          alt={`${p.title} screenshot`}
          fill
          sizes={wide ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="bg-grid absolute inset-0 grid place-items-center [mask-image:none]">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-transparent" />
          <span className="relative font-mono text-5xl font-semibold tracking-tighter text-accent/70 transition-transform duration-500 group-hover:scale-110">
            {initials}
          </span>
        </div>
      )}
      <span className="absolute left-4 top-4 rounded-full border border-border bg-card/90 px-3 py-1 font-mono text-xs text-fg-muted backdrop-blur">
        {p.category}
      </span>
      {p.featured && (
        <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 font-mono text-xs text-accent-fg">Featured</span>
      )}
    </div>
  );

  return (
    <article
      className={`group relative h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 flex flex-col`}
    >
      {caseStudy ? (
        <Link href={caseStudy} tabIndex={-1} aria-hidden="true" className="block">
          {cover}
        </Link>
      ) : (
        cover
      )}

      <div className={`flex flex-1 flex-col ${wide ? "p-6 lg:p-8" : "p-6"}`}>
        <h3 className={`font-semibold text-fg ${wide ? "text-xl lg:text-2xl" : "text-lg"}`}>
          {caseStudy ? (
            <Link href={caseStudy} className="transition-colors hover:text-accent">
              {p.title}
            </Link>
          ) : (
            p.title
          )}
        </h3>
        <p className={`mt-2 flex-1 leading-relaxed text-fg-muted ${wide ? "text-base" : "text-sm"}`}>{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {(caseStudy || p.liveUrl || p.githubUrl) && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4">
            {caseStudy && (
              <Link href={caseStudy} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                Case study <ArrowRight className="size-4" />
              </Link>
            )}
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-fg">
                Live site <ArrowUpRight className="size-4" />
              </a>
            )}
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-fg">
                <GithubIcon className="size-4" /> Source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const reduce = useReducedMotion();
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <Section id="projects">
      <SectionHeading
        index="03"
        eyebrow="Projects"
        title="Selected work"
        description="A mix of web apps, ERP solutions and Django platforms I've designed and built."
      />

      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
              active === f
                ? "bg-fg text-bg"
                : "border border-border text-fg-muted hover:border-fg-subtle hover:text-fg"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout={!reduce} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.title}
              className={p.featured && active === "All" ? "sm:col-span-2" : undefined}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard p={p} wide={p.featured && active === "All"} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-12 text-center">
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          <GithubIcon className="size-4" /> More on GitHub
        </a>
      </div>
    </Section>
  );
}
