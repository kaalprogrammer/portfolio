import { Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = [
    { href: profile.socials.github, label: "GitHub", icon: <GithubIcon className="size-4.5" /> },
    { href: profile.socials.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-4.5" /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="size-4.5" /> },
  ];
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target={s.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={s.label}
          className="grid size-11 place-items-center rounded-full border border-border text-fg-muted transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}
