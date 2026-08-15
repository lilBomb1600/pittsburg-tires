import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact | Pittsburg Tires And Wheels",
  description: "Get in touch with Pittsburg Tires And Wheels — call, visit, or send a message.",
};

export default function ContactPage() {
  return (
    <div className="bg-asphalt pb-24 pt-40 sm:pt-48">
      <Container>
        <span className="mb-4 inline-block bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-asphalt">
          Contact
        </span>
        <h1 className="font-display text-balance text-4xl font-bold uppercase text-chalk sm:text-5xl">Get In Touch</h1>
        <p className="mt-4 max-w-xl text-balance text-lg leading-relaxed text-steel">
          Call, stop by, or send a message — {business.appointments}
        </p>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 text-yellow">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-semibold uppercase text-chalk">Address</h3>
                <p className="mt-1 text-sm text-steel">{business.address.line1}</p>
                <p className="text-sm text-steel">{business.address.line2}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 text-yellow">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-semibold uppercase text-chalk">Phone</h3>
                <a href={business.phoneHref} className="mt-1 block text-sm text-steel hover:text-yellow">{business.phone}</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10 text-yellow">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display font-semibold uppercase text-chalk">Hours</h3>
                <p className="mt-1 text-sm text-steel">Mon – Sun: 9:00 AM – 6:00 PM</p>
                <p className="mt-0.5 text-xs text-steel-dark">{business.hoursNote}</p>
              </div>
            </div>

            <div className="overflow-hidden border border-white/10 grayscale invert">
              <iframe src={business.mapsEmbedSrc} className="h-64 w-full" loading="lazy" title="Pittsburg Tires And Wheels location map" />
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
