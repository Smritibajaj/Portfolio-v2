import { profile } from "@/data/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#07070c]/92">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-1 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-2">
        <a
          href="#hero"
          className="inline-flex min-h-11 items-center font-display text-base text-white sm:text-lg"
        >
          {profile.name}
        </a>
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-1 sm:justify-end sm:gap-2"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 shrink-0 items-center px-2 text-sm text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
