import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";

export const metadata: Metadata = {
  title: "Gallery | Pittsburg Tires And Wheels",
  description: "A look inside the shop — Pittsburg Tires And Wheels.",
};

export default function GalleryPage() {
  return (
    <div className="bg-asphalt pb-24 pt-40 sm:pt-48">
      <Container>
        <span className="mb-4 inline-block bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-asphalt">
          Gallery
        </span>
        <h1 className="font-display text-balance text-4xl font-bold uppercase text-chalk sm:text-5xl">On the Lift</h1>
        <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-steel">
          A look inside the shop — real work, real customers.
        </p>

        <div className="mt-12">
          <MasonryGallery />
        </div>
      </Container>
    </div>
  );
}
