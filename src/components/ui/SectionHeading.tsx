import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <span className="mb-4 inline-block bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-asphalt">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-balance text-4xl font-semibold uppercase text-chalk sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 text-balance text-base leading-relaxed text-steel">{subtitle}</p>}
    </div>
  );
}
