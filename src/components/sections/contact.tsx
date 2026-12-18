"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, Section, SectionHeading } from "@/components/ui";
import { SocialLinks } from "@/components/social-links";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(data: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (data.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) e.email = "Please enter a valid email address.";
  if (data.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

const inputCls =
  "w-full rounded-xl border bg-bg px-4 py-3 text-base text-fg placeholder:text-fg-subtle transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const update = (k: keyof typeof form) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: ev.target.value }));
    if (errors[k as keyof Errors]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`contact-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.error === "not_configured") {
          const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
          const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
          window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
          setStatus("idle");
          return;
        }
        throw new Error(data.error || "Something went wrong.");
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "", company: "" });
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const field = (k: keyof Errors) => ({
    id: `contact-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `contact-${k}-error` : undefined,
    className: `${inputCls} ${errors[k] ? "border-red-500" : "border-border"}`,
  });

  return (
    <Section id="contact" subtle>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title="Let's build something together."
            description="Have an Odoo project, a web app idea or a role you think I'd fit? Send me a message and I'll get back to you within a day or two."
          />
          <Reveal className="space-y-6">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-lg font-medium text-fg transition-colors hover:text-accent"
            >
              <span className="grid size-11 place-items-center rounded-full bg-accent-soft text-accent">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              {profile.email}
            </a>
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          {status === "sent" ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center" role="status">
              <CheckCircle2 className="size-12 text-emerald-500" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-fg">Message sent!</h3>
              <p className="mt-2 text-fg-muted">Thanks for reaching out. I&apos;ll reply soon.</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 cursor-pointer text-sm font-medium text-accent hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-fg">
                    Name
                  </label>
                  <input {...field("name")} type="text" autoComplete="name" placeholder="Jane Doe" value={form.name} onChange={update("name")} />
                  {errors.name && <p id="contact-name-error" className="mt-1.5 text-sm text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-fg">
                    Email
                  </label>
                  <input {...field("email")} type="email" autoComplete="email" placeholder="jane@company.com" value={form.email} onChange={update("email")} />
                  {errors.email && <p id="contact-email-error" className="mt-1.5 text-sm text-red-500">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-fg">
                  Message
                </label>
                <textarea {...field("message")} rows={6} placeholder="Tell me about your project…" value={form.message} onChange={update("message")} />
                {errors.message && <p id="contact-message-error" className="mt-1.5 text-sm text-red-500">{errors.message}</p>}
              </div>

              {/* Honeypot: hidden from people, catches bots */}
              <div className="hidden" aria-hidden="true">
                <label>
                  Company
                  <input type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={update("company")} />
                </label>
              </div>

              {status === "error" && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400" role="alert">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-fg transition-colors duration-200 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <Send className="size-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
