import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on Odoo, Python and full-stack development.",
};

export default function BlogIndex() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <p className="mb-3 font-mono text-sm text-accent">Blog</p>
      <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">Writing</h1>
      <p className="mt-4 text-lg text-fg-muted">Articles on Odoo, Python and building full-stack apps.</p>

      <div className="mt-14 space-y-4">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="group block rounded-2xl border border-border bg-card p-6 transition-colors duration-200 hover:border-accent/50"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{p.readingTime} min read</span>
            </div>
            <h2 className="mt-3 text-xl font-semibold text-fg transition-colors group-hover:text-accent">{p.title}</h2>
            <p className="mt-2 leading-relaxed text-fg-muted">{p.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
        {posts.length === 0 && <p className="text-fg-muted">No posts yet.</p>}
      </div>
    </div>
  );
}
