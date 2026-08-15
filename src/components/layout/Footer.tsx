import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { business } from "@/data/business";

export function Footer() {
  return (
    <footer className="bg-asphalt">
      <div className="hazard-stripes h-2 w-full" />
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-steel">
            New & used tires, custom wheels, alignments, and brakes in Pittsburg, CA. Walk-ins welcome, no appointment
            needed.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-yellow">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-steel">
            <li><Link href="/services" className="hover:text-yellow">Services</Link></li>
            <li><Link href="/gallery" className="hover:text-yellow">Gallery</Link></li>
            <li><Link href="/about" className="hover:text-yellow">About</Link></li>
            <li><Link href="/contact" className="hover:text-yellow">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-yellow">Visit</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-steel">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow" />
              {business.address.full}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-yellow" />
              <a href={business.phoneHref} className="hover:text-yellow">{business.phone}</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-yellow">Hours</h4>
          <p className="mt-4 text-sm text-steel">Mon – Sun</p>
          <p className="text-sm font-semibold text-chalk">9:00 AM – 6:00 PM</p>
          <p className="mt-1 text-xs text-steel">{business.hoursNote}</p>
        </div>
      </Container>

      <Container className="border-t border-white/10 pb-8 pt-6 text-xs text-steel-dark">
        © {new Date().getFullYear()} Pittsburg Tires And Wheels. All rights reserved.
      </Container>
    </footer>
  );
}
