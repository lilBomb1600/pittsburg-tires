import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { business } from "@/data/business";
import { galleryImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "About | Pittsburg Tires And Wheels",
  description: business.description,
};

const heroImage = galleryImages.find((g) => g.id === "customer-wheel-pirelli")!;

const values = [
  { title: "Straight talk, straight prices", body: "We quote it straight the first time — no upsell, no scare tactics, no surprise fees at the counter." },
  { title: "Fast, without cutting corners", body: "Most tire installs and repairs are done in 20–30 minutes, without rushing the job." },
  { title: "Backed by a real warranty", body: "Our alignments come with a warranty, because we stand behind the work we do." },
];

export default function AboutPage() {
  return (
    <div className="bg-asphalt">
      <section className="pb-16 pt-40 sm:pt-48">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="mb-4 inline-block bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-asphalt">
              About Us
            </span>
            <h1 className="font-display text-balance text-4xl font-bold uppercase text-chalk sm:text-5xl">
              Qualified Techs. Honest Work.
            </h1>
            <p className="mt-5 max-w-lg text-balance text-lg leading-relaxed text-steel">{business.description}</p>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-square overflow-hidden border border-white/10">
            <SmartImage src={heroImage.src} alt={heroImage.alt} ready={heroImage.ready} sizes="560px" priority />
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-white/5 bg-asphalt-light py-24 sm:py-28">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <span className="mb-4 inline-block bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-asphalt">
              What Matters to Us
            </span>
            <h2 className="font-display text-balance text-3xl font-semibold uppercase text-chalk sm:text-4xl">Our Values</h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="bg-asphalt p-7">
                <Check className="h-6 w-6 text-yellow" />
                <h3 className="font-display mt-4 text-lg font-semibold uppercase tracking-wide text-chalk">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <Reveal className="border border-white/10 bg-asphalt-light p-10 text-center sm:p-14">
            <h2 className="font-display text-balance text-2xl font-bold uppercase text-chalk sm:text-3xl">
              Walk-ins welcome. Appointments available.
            </h2>
            <p className="mt-3 text-steel">Call {business.phone} or just stop by — open 7 days, 9am – 6pm.</p>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
