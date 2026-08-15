import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { galleryImages } from "@/data/gallery";

const preview = galleryImages.slice(0, 5);
const sizeByIndex = ["sm:col-span-2 sm:row-span-2", "", "", "", "sm:col-span-2"];

export function GalleryPreview() {
  return (
    <section className="bg-asphalt-light py-24 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="The Shop" title="On the Lift" />
          <Link href="/gallery" className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-yellow">
            Full gallery
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-4">
          {preview.map((img, i) => (
            <Reveal key={img.id} delay={i * 0.05} className={`relative aspect-square bg-asphalt ${sizeByIndex[i] ?? ""}`}>
              <SmartImage src={img.src} alt={img.alt} ready={img.ready} sizes="(min-width: 1024px) 320px, 45vw" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
