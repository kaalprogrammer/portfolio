import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Gallery } from "@/components/gallery";
import { GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/ui";

const withPages = projects.filter((p) => p.slug);
const findProject = (slug: string) => withPages.find((p) => p.slug === slug);

export function generateStaticParams() {
  return withPages.map((p) => ({ slug: p.slug! }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = findProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.tagline ?? p.description,
    openGraph: p.image ? { images: [p.image] } : undefined,
  };
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-accent">
        <ArrowLeft className="size-4" /> All projects
      </Link>
      <Suspense fallback={<div className="mt-10 h-96 animate-pulse rounded-2xl bg-bg-subtle" aria-hidden="true" />}>
        <ProjectBody params={params} />
      </Suspense>
    </div>
  );
}

async function ProjectBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = findProject(slug);
  if (!p) notFound();

  const idx = withPages.indexOf(p);
  const next = withPages[(idx + 1) % withPages.length];

  return (
    <>
      {/* Header */}
      <header className="mt-10 grid gap-10 border-b border-border pb-14 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-sm text-accent">{p.category}</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-fg sm:text-5xl">{p.title}</h1>
          {p.tagline && <p className="mt-5 max-w-2xl text-xl leading-relaxed text-fg-muted">{p.tagline}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg shadow-lg shadow-accent/20 transition-colors hover:bg-accent-hover"
              >
                Visit live site <ArrowUpRight className="size-4" />
              </a>
            )}
            {p.githubUrl && (
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
              >
                <GithubIcon className="size-4" /> Source code
              </a>
            )}
          </div>
        </div>

        <dl className="space-y-5 rounded-2xl border border-border bg-card p-6">
          {p.role && (
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Role</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-fg">{p.role}</dd>
            </div>
          )}
          <div>
            <dt className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Tech stack</dt>
            <dd className="mt-2.5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                  {t}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      </header>

      {/* Stats */}
      {p.stats && (
        <div className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border mt-14 ${p.stats.length === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3"}`}>
          {p.stats.map((s) => (
            <div key={s.label} className="bg-card p-6">
              <p className="text-3xl font-semibold tracking-tight text-fg">{s.value}</p>
              <p className="mt-1 text-sm text-fg-subtle">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Overview + highlights */}
      <section className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        {p.overview && (
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-tight text-fg">Overview</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-fg-muted">
              {p.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </Reveal>
        )}
        {p.highlights && (
          <Reveal delay={0.08}>
            <h2 className="text-2xl font-semibold tracking-tight text-fg">Highlights</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <li key={h.title} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-accent" aria-hidden="true" />
                    <p className="font-medium text-fg">{h.title}</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{h.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </section>

      {/* Gallery */}
      {p.gallery && p.gallery.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight text-fg">Screenshots</h2>
          <Gallery shots={p.gallery} />
        </section>
      )}

      {/* Next project */}
      {next && next !== p && (
        <Link
          href={`/projects/${next.slug}`}
          className="group mt-24 flex items-center justify-between gap-6 rounded-2xl border border-border bg-bg-subtle p-8 transition-colors hover:border-accent/50"
        >
          <div>
            <p className="font-mono text-sm text-fg-subtle">Next project</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent">{next.title}</p>
          </div>
          <ArrowRight className="size-6 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:text-accent" />
        </Link>
      )}
    </>
  );
}
