import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { profile } from "@/data/portfolio";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return { title: post.meta.title, description: post.meta.excerpt };
}

export default function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-accent">
        <ArrowLeft className="size-4" /> All articles
      </Link>
      <Suspense fallback={<PostSkeleton />}>
        <PostBody params={params} />
      </Suspense>
    </article>
  );
}

function PostSkeleton() {
  return (
    <div className="mt-10 animate-pulse" aria-hidden="true">
      <div className="h-6 w-32 rounded-full bg-bg-subtle" />
      <div className="mt-6 h-12 w-4/5 rounded-xl bg-bg-subtle" />
      <div className="mt-4 h-5 w-3/5 rounded bg-bg-subtle" />
      <div className="mt-14 space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-4 rounded bg-bg-subtle" />
        ))}
      </div>
    </div>
  );
}

async function PostBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const { meta, html } = post;

  return (
    <>
      <header className="mt-10 border-b border-border pb-10">
        <div className="flex flex-wrap gap-2">
          {meta.tags.map((t) => (
            <span key={t} className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
              {t}
            </span>
          ))}
        </div>
        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-fg sm:text-5xl">{meta.title}</h1>
        <p className="mt-5 text-lg text-fg-muted">{meta.excerpt}</p>
        <div className="mt-6 flex items-center gap-3 font-mono text-xs text-fg-subtle">
          <span>{profile.name}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{meta.readingTime} min read</span>
        </div>
      </header>

      {/* Content comes from your own markdown files in /content/blog */}
      <div className="prose-post mt-10" dangerouslySetInnerHTML={{ __html: html }} />

      <div className="mt-16 rounded-2xl border border-border bg-bg-subtle p-8 text-center">
        <p className="text-lg font-semibold text-fg">Need help with Odoo or a web app?</p>
        <p className="mt-2 text-fg-muted">I&apos;m available for freelance projects.</p>
        <Link
          href="/#contact"
          className="mt-6 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
        >
          Get in touch
        </Link>
      </div>
    </>
  );
}
