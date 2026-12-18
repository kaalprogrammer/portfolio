"use client";

import { motion, useReducedMotion } from "motion/react";

/** Fades + slides children in once when they scroll into view. Respects reduced motion. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-sm text-accent">
        <span className="text-fg-subtle">{index} /</span> {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-fg-muted">{description}</p>}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  subtle = false,
}: {
  id: string;
  children: React.ReactNode;
  subtle?: boolean;
}) {
  return (
    <section id={id} className={`py-24 sm:py-32 ${subtle ? "border-y border-border bg-bg-subtle" : ""}`}>
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}
