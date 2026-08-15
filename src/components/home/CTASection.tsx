import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { business } from "@/data/business";

export function CTASection() {
  return (
    <section className="bg-yellow py-16">
      <Container className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase text-asphalt sm:text-3xl">Walk in today.</h2>
          <p className="mt-2 font-medium text-asphalt/70">No appointment needed · Open 7 days</p>
        </div>
        <a
          href={business.phoneHref}
          className="flex items-center gap-2 bg-asphalt px-7 py-4 text-sm font-bold uppercase tracking-wide text-chalk transition-transform hover:-translate-y-0.5"
        >
          <Phone className="h-4 w-4" />
          {business.phone}
        </a>
      </Container>
    </section>
  );
}
