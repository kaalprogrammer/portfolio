import { profile } from "@/data/portfolio";
import { SocialLinks } from "./social-links";

async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <p className="text-sm text-fg-subtle">
          © <Year /> {profile.name}. Built with Next.js & Tailwind CSS.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
