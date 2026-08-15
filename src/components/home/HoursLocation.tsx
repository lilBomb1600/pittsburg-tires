import { Clock, MapPin, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/business";

export function HoursLocation() {
  return (
    <section className="border-t border-white/5 bg-asphalt py-24 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-2">
        <Reveal className="overflow-hidden border border-white/10 grayscale invert">
          <iframe src={business.mapsEmbedSrc} className="h-72 w-full lg:h-full lg:min-h-[320px]" loading="lazy" title="Pittsburg Tires And Wheels location map" />
        </Reveal>

        <Reveal delay={0.1} className="border border-white/10 bg-asphalt-light p-8 sm:p-10">
          <div className="flex items-center gap-2 text-yellow">
            <Clock className="h-5 w-5" />
            <h3 className="font-display text-xl font-semibold uppercase text-chalk">Hours</h3>
          </div>
          <div className="mt-4 flex items-baseline justify-between border-b border-white/10 py-2 text-sm">
            <span className="text-steel">Monday – Sunday</span>
            <span className="font-semibold text-chalk">9:00 AM – 6:00 PM</span>
          </div>
          <p className="mt-3 text-xs text-steel-dark">{business.hoursNote}</p>

          <div className="mt-8 flex items-center gap-2 text-yellow">
            <MapPin className="h-5 w-5" />
            <h3 className="font-display text-xl font-semibold uppercase text-chalk">Location</h3>
          </div>
          <p className="mt-3 text-sm text-steel">{business.address.full}</p>
          <a
            href={business.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 bg-yellow px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-asphalt transition-transform hover:-translate-y-0.5"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
