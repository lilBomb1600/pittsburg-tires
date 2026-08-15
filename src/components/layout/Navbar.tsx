"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { business } from "@/data/business";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-yellow sm:block">
        <Container className="flex h-9 items-center justify-between text-xs font-semibold uppercase tracking-wide text-asphalt">
          <span>Open 7 Days · 9AM – 6PM · {business.appointments}</span>
          <a href={business.phoneHref} className="flex items-center gap-1.5 hover:underline">
            <Phone className="h-3.5 w-3.5" />
            {business.phone}
          </a>
        </Container>
      </div>

      {/* Main nav */}
      <div className="border-b border-white/5 bg-asphalt/95 backdrop-blur-lg">
        <Container className="flex h-18 items-center justify-between py-3">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-semibold uppercase tracking-wide text-steel transition-colors hover:text-yellow">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href={business.phoneHref}
              className="rounded-none bg-yellow px-6 py-3 text-sm font-bold uppercase tracking-wide text-asphalt transition-transform hover:-translate-y-0.5"
            >
              Call Now
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center border border-white/15 text-chalk lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </Container>
      </div>

      {open && (
        <div className="border-b border-white/5 bg-asphalt lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 text-base font-semibold uppercase tracking-wide text-chalk hover:text-yellow"
              >
                {l.label}
              </Link>
            ))}
            <a href={business.phoneHref} className="mt-2 flex items-center gap-2 bg-yellow px-3 py-3 text-base font-bold uppercase text-asphalt">
              <Phone className="h-4 w-4" />
              {business.phone}
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
