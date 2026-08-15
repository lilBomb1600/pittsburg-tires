import type { Metadata } from "next";
import { CircleDot, Crosshair, Disc2, Disc3, Gauge, Phone, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services | Pittsburg Tires And Wheels",
  description: "New & used tires, custom wheels, alignments, brakes, and more — Pittsburg Tires And Wheels.",
};

const iconMap = { tire: Disc3, wheel: CircleDot, align: Crosshair, brake: Disc2, gauge: Gauge, wrench: Wrench };

export default function ServicesPage() {
  return (
    <div className="bg-asphalt">
      <section className="pb-16 pt-40 sm:pt-48">
        <Container>
          <span className="mb-4 inline-block bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-asphalt">
            Services
          </span>
          <h1 className="font-display text-balance text-4xl font-bold uppercase text-chalk sm:text-5xl">
            Everything Your Tires & Wheels Need
          </h1>
          <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-steel">{business.description}</p>
          <a
            href={business.phoneHref}
            className="mt-7 inline-flex items-center gap-2 bg-yellow px-7 py-4 text-sm font-bold uppercase tracking-wide text-asphalt transition-transform hover:-translate-y-0.5"
          >
            <Phone className="h-4 w-4" />
            Call {business.phone}
          </a>
        </Container>
      </section>

      <section className="pb-24 sm:pb-28">
        <Container>
          <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
            {services.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <div key={s.id} id={s.id} className="scroll-mt-40 bg-asphalt-light p-8">
                  <Icon className="h-9 w-9 text-yellow" strokeWidth={1.75} />
                  <h2 className="font-display mt-5 text-xl font-semibold uppercase tracking-wide text-chalk">{s.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{s.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
