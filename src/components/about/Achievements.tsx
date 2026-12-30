import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <div className="mt-10">
      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
        Achievement
      </p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {achievements.map((item) => (
          <li
            key={item.id}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
          >
            <h3 className="font-display text-xl text-white">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
