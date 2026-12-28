import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <div className="mt-10">
      <p className="text-xs uppercase tracking-[0.24em] text-emerald-300">
        Achievements
      </p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {achievements.map((item) => (
          <li
            key={item.id}
            className="rounded-3xl border border-emerald-300/25 bg-emerald-300/[0.06] p-5"
          >
            <h3 className="font-display text-2xl text-white">{item.title}</h3>
            <p className="mt-2 text-sm text-emerald-100">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
