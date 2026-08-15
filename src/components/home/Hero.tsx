"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Disc3, CircleDot, Crosshair, Disc2, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { StarRating } from "@/components/ui/StarRating";
import { business } from "@/data/business";

const quickLinks = [
  { href: "/services#new-used-tires", label: "Tires", icon: Disc3, featured: true },
  { href: "/services#custom-wheels", label: "Wheels", icon: CircleDot, featured: false },
  { href: "/services#wheel-alignment", label: "Alignment", icon: Crosshair, featured: false },
  { href: "/services#brake-replacement", label: "Brakes", icon: Disc2, featured: false, wide: true },
];

function WheelGraphic() {
  return (
    <motion.svg
      viewBox="0 0 400 400"
      className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] opacity-[0.07] sm:-right-24"
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      aria-hidden
    >
      <circle cx="200" cy="200" r="180" fill="none" stroke="#f5c518" strokeWidth="14" />
      <circle cx="200" cy="200" r="60" fill="none" stroke="#f5c518" strokeWidth="14" />
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const x1 = 200 + Math.cos(angle) * 70;
        const y1 = 200 + Math.sin(angle) * 70;
        const x2 = 200 + Math.cos(angle) * 172;
        const y2 = 200 + Math.sin(angle) * 172;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f5c518" strokeWidth="10" />;
      })}
    </motion.svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-asphalt pb-24 pt-40 sm:pt-48">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <WheelGraphic />
      </div>

      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-steel"
            >
              <StarRating rating={business.rating} size={13} />
              <span>
                {business.rating} · {business.reviewCount} {business.reviewSource} reviews
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display mt-6 max-w-2xl text-balance text-5xl font-bold uppercase leading-[1.02] text-chalk sm:text-6xl lg:text-[4.6rem]"
            >
              New tires
              <br />
              today.
              <br />
              <span className="text-yellow">No appointment.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-steel"
            >
              {business.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href={business.phoneHref}
                className="flex items-center gap-2 bg-yellow px-7 py-4 text-sm font-bold uppercase tracking-wide text-asphalt transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                Call {business.phone}
              </a>
              <Link
                href="/contact"
                className="border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-wide text-chalk transition-colors hover:border-yellow hover:text-yellow"
              >
                Get Directions
              </Link>
            </motion.div>
          </div>

          {/* Asymmetric bento service picker */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-4 grid-rows-2 gap-px overflow-hidden border border-white/10 bg-white/10 lg:mt-2"
          >
            {quickLinks.map(({ href, label, icon: Icon, featured, wide }) => (
              <Link
                key={label}
                href={href}
                className={`group flex flex-col items-center justify-center gap-3 px-4 py-8 text-center transition-colors ${
                  featured ? "col-span-2 row-span-2 bg-yellow hover:bg-yellow-dark" : "bg-asphalt-light hover:bg-asphalt-lighter"
                } ${wide ? "col-span-2" : "col-span-1"}`}
              >
                <Icon className={`h-8 w-8 transition-transform group-hover:scale-110 ${featured ? "text-asphalt" : "text-yellow"}`} />
                <span className={`font-display text-sm font-semibold uppercase tracking-wide ${featured ? "text-asphalt" : "text-chalk"}`}>
                  {label}
                </span>
                {featured && <span className="text-[10px] font-bold uppercase tracking-widest text-asphalt/60">Most Requested</span>}
              </Link>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
