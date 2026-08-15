import Link from "next/link";
import { ArrowRight, CircleDot, Crosshair, Disc2, Disc3, Gauge, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

const iconMap = { tire: Disc3, wheel: CircleDot, align: Crosshair, brake: Disc2, gauge: Gauge, wrench: Wrench };

// Bento sizing by position — index 0 is the feature tile, index 3 is wide.
const sizeByIndex = ["sm:col-span-2 sm:row-span-2", "", "", "sm:col-span-2", "", "", "", ""];

export function ServicesGrid() {
  return (
    <section className="bg-asphalt py-24 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="What We Do" title="Full-Service Tire & Wheel Shop" />
          <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-yellow">
            All services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-4">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon];
            const featured = i === 0;
            return (
              <Reveal
                key={s.id}
                delay={i * 0.04}
                className={`group flex flex-col justify-center bg-asphalt-light p-7 transition-colors hover:bg-asphalt-lighter ${sizeByIndex[i] ?? ""} ${featured ? "bg-yellow hover:bg-yellow-dark" : ""}`}
              >
                <Icon className={featured ? "h-10 w-10 text-asphalt" : "h-8 w-8 text-yellow"} strokeWidth={1.75} />
                <h3 className={`font-display mt-5 font-semibold uppercase tracking-wide ${featured ? "text-2xl text-asphalt" : "text-lg text-chalk"}`}>
                  {s.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${featured ? "text-asphalt/70" : "text-steel"}`}>{s.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
