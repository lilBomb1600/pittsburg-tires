import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden>
        <circle cx="20" cy="20" r="18" fill="none" stroke="#f5c518" strokeWidth="3" />
        <circle cx="20" cy="20" r="6" fill="#f5c518" />
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i * 60 * Math.PI) / 180;
          const x1 = 20 + Math.cos(angle) * 8;
          const y1 = 20 + Math.sin(angle) * 8;
          const x2 = 20 + Math.cos(angle) * 15;
          const y2 = 20 + Math.sin(angle) * 15;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f5c518" strokeWidth="2.5" />;
        })}
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold uppercase tracking-wide text-chalk">Pittsburg</span>
        <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-yellow">Tires & Wheels</span>
      </span>
    </Link>
  );
}
