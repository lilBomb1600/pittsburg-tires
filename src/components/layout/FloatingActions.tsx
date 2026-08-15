"use client";

import { Phone } from "lucide-react";
import { business } from "@/data/business";

export function FloatingActions() {
  return (
    <a
      href={business.phoneHref}
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2 bg-yellow py-4 text-sm font-bold uppercase tracking-wide text-asphalt sm:hidden"
    >
      <Phone className="h-4 w-4" />
      Call Now — {business.phone}
    </a>
  );
}
