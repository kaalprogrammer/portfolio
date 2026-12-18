"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { SocialLinks } from "@/components/social-links";

const code = [
  [["kw", "class "], ["fn", "SaleOrder"], ["p", "(models.Model):"]],
  [["p", "    _inherit = "], ["str", "'sale.order'"]],
  [],
  [["p", "    delivery_eta = fields."], ["fn", "Datetime"], ["p", "("]],
  [["p", "        compute="], ["str", "'_compute_eta'"], ["p", ", store="], ["kw", "True"]],
  [["p", "    )"]],
  [],
  [["p", "    "], ["dec", "@api.depends"], ["p", "("], ["str", "'carrier_id'"], ["p", ")"]],
  [["kw", "    def "], ["fn", "_compute_eta"], ["p", "(self):"]],
  [["kw", "        for "], ["p", "order "], ["kw", "in "], ["p", "self:"]],
  [["p", "            order.delivery_eta = order."], ["fn", "_eta"], ["p", "()"]],
] as const;

const tone: Record<string, string> = {
  kw: "text-[#c792ea]",
  fn: "text-[#82aaff]",
  str: "text-[#c3e88d]",
  dec: "text-[#ffcb6b]",
  p: "text-slate-300",
};

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_1fr] lg:pb-32">
        <div>
          <motion.div {...fade(0)} className="mb-8 flex items-center gap-4">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photo} alt={profile.name} className="size-14 rounded-full object-cover ring-2 ring-border" />
            ) : (
              <div className="grid size-14 place-items-center rounded-full bg-accent-soft font-mono text-lg font-semibold text-accent ring-1 ring-border">
                {initials}
              </div>
            )}
            {profile.availableForWork && (
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-fg-muted">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Available for freelance work
              </span>
            )}
          </motion.div>

          <motion.p {...fade(0.05)} className="mb-4 font-mono text-sm text-accent">
            Hi, my name is
          </motion.p>
          <motion.h1
            {...fade(0.1)}
            className="text-5xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-7xl"
          >
            {profile.name}
            <span className="text-accent">.</span>
          </motion.h1>
          <motion.p {...fade(0.18)} className="mt-5 text-xl font-medium text-fg-muted sm:text-2xl">
            {profile.titles.join(" · ")}
          </motion.p>
          <motion.p {...fade(0.24)} className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            {profile.tagline}
          </motion.p>

          {profile.location && (
            <motion.p {...fade(0.28)} className="mt-4 inline-flex items-center gap-1.5 text-sm text-fg-subtle">
              <MapPin className="size-4" /> {profile.location}
            </motion.p>
          )}

          <motion.div {...fade(0.32)} className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-fg shadow-lg shadow-accent/20 transition-colors duration-200 hover:bg-accent-hover"
            >
              View my work <ArrowUpRight className="size-4" />
            </Link>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                Download CV <Download className="size-4" />
              </a>
            ) : (
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                Get in touch
              </Link>
            )}
            <SocialLinks className="sm:ml-2" />
          </motion.div>
        </div>

        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 30, rotate: 1.5 },
                animate: { opacity: 1, y: 0, rotate: 0 },
                transition: { duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/20 via-transparent to-transparent blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0f172a] shadow-2xl shadow-slate-900/20">
            <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-slate-500">models/sale_order.py</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6" aria-label="Example Odoo Python code">
              {code.map((line, i) => (
                <div key={i} className="flex">
                  <span className="mr-5 w-5 select-none text-right text-slate-600">{i + 1}</span>
                  <span>
                    {line.map(([t, s], j) => (
                      <span key={j} className={tone[t]}>
                        {s}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          </div>
          <div className="absolute -right-4 -top-6 rounded-xl border border-border bg-card px-4 py-3 shadow-xl">
            <p className="font-mono text-xs text-fg-subtle">stack</p>
            <p className="text-sm font-medium text-fg">Odoo · Django · Next.js</p>
          </div>
        </motion.div>
      </div>

      <div className="relative flex justify-center pb-10">
        <Link href="#about" aria-label="Scroll to about section" className="grid size-11 place-items-center rounded-full border border-border text-fg-subtle transition-colors hover:text-accent">
          <ArrowDown className="size-4" />
        </Link>
      </div>
    </section>
  );
}
