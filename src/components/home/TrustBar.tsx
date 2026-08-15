import { Gauge } from "@/components/ui/Gauge";
import { business } from "@/data/business";

const stats = [
  { value: `${business.rating}★`, label: `${business.reviewCount} Google Reviews`, percent: 94 },
  { value: "7/7", label: "Open Every Day", percent: 100 },
  { value: "Yes", label: "Walk-Ins Welcome", percent: 100 },
  { value: "30 Min", label: "Avg. Tire Install", percent: 85 },
];

export function TrustBar() {
  return (
    <section className="diagonal-top diagonal-bottom -my-1 bg-yellow py-12 sm:py-14">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-8 px-5 sm:px-8 lg:grid-cols-4">
        {stats.map((s) => (
          <Gauge key={s.label} percent={s.percent} value={s.value} label={s.label} />
        ))}
      </div>
    </section>
  );
}
