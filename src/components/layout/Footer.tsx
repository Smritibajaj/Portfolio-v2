import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-8 text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2027 {profile.name}</p>
        <p>Berlin · Senior full-stack and AI engineering</p>
      </div>
    </footer>
  );
}
