export function HeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="hero-fallback absolute inset-0 overflow-hidden"
    >
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-violet-500/25 blur-3xl" />
      <div className="hero-grid absolute inset-0 opacity-40" />
    </div>
  );
}
