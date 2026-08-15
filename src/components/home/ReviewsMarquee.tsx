import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StarRating } from "@/components/ui/StarRating";
import { reviews } from "@/data/reviews";
import { business } from "@/data/business";

const loop = [...reviews, ...reviews];

export function ReviewsMarquee() {
  return (
    <section className="overflow-hidden bg-asphalt-light py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Reviews"
          title="No-Nonsense Service, Honest Prices"
          subtitle={`Rated ${business.rating} on ${business.reviewSource}, from ${business.reviewCount} reviews.`}
          align="center"
          className="mx-auto max-w-xl"
        />
      </Container>

      <div className="group mt-14 w-full">
        <div className="animate-marquee flex w-max gap-5 group-hover:[animation-play-state:paused]">
          {loop.map((r, i) => (
            <div key={`${r.name}-${i}`} className="flex w-[340px] shrink-0 flex-col border border-white/10 bg-asphalt p-6">
              <Quote className="h-5 w-5 text-yellow" />
              <p className="mt-3 line-clamp-5 flex-1 text-sm leading-relaxed text-steel">{r.text}</p>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="font-display text-sm font-semibold text-chalk">{r.name}</p>
                  <p className="text-xs text-steel-dark">{r.location}</p>
                </div>
                <StarRating rating={r.rating} size={13} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
