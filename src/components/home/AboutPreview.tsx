import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { galleryImages } from "@/data/gallery";

const points = ["No-nonsense, honest pricing", "Won't sell you what you don't need", "Alignments backed by warranty", "Most repairs done in under 30 minutes"];

const image = galleryImages.find((g) => g.id === "shop-alignment-bay")!;

export function AboutPreview() {
  return (
    <section className="relative border-t border-white/5 bg-asphalt py-24 sm:py-28">
      <div className="tread-pattern pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 lg:block" />

      <Container>
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="relative aspect-[5/4] overflow-hidden border border-white/10 lg:col-span-7">
            <SmartImage src={image.src} alt={image.alt} ready={image.ready} sizes="720px" />
          </Reveal>

          <Reveal
            delay={0.15}
            className="relative z-10 -mt-10 border border-white/10 bg-asphalt-light p-8 sm:p-10 lg:col-span-6 lg:col-start-6 lg:-mt-16"
          >
            <span className="mb-4 inline-block bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-asphalt">
              Why Pittsburg Tires
            </span>
            <h2 className="font-display text-balance text-3xl font-semibold uppercase text-chalk sm:text-4xl">
              Qualified techs. Zero upsell.
            </h2>
            <p className="mt-5 text-balance leading-relaxed text-steel">
              Our team respects your time and your wallet — quoting you straight, working fast, and standing behind
              the work with a real warranty on alignments.
            </p>
            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-chalk">
                  <Check className="h-4 w-4 shrink-0 text-yellow" />
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/about" className="group mt-7 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-yellow">
              Read our story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
