import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { formatDate, getAllPosts } from "@/lib/blog";
import { Reveal, Section, SectionHeading } from "@/components/ui";

export function BlogPreview() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <Section id="blog">
      <SectionHeading
        index="05"
        eyebrow="Writing"
        title="Notes from the trenches"
        description="Articles on Odoo, Python and building full-stack apps."
      />
      <div className="divide-y divide-border border-y border-border">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <Link
              href={`/blog/${p.slug}`}
              className="group grid gap-2 py-7 sm:grid-cols-[160px_1fr_auto] sm:items-center sm:gap-8"
            >
              <time dateTime={p.date} className="font-mono text-sm text-fg-subtle">
                {formatDate(p.date)}
              </time>
              <div>
                <h3 className="text-lg font-semibold text-fg transition-colors group-hover:text-accent">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-fg-muted">{p.excerpt}</p>
              </div>
              <ArrowUpRight className="hidden size-5 text-fg-subtle transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block" aria-hidden="true" />
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
          All articles <ArrowRight className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
