import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ReviewsMarquee } from "@/components/home/ReviewsMarquee";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HoursLocation } from "@/components/home/HoursLocation";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AboutPreview />
      <ReviewsMarquee />
      <GalleryPreview />
      <HoursLocation />
      <CTASection />
    </>
  );
}
