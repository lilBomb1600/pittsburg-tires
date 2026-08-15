"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 hidden h-11 w-11 items-center justify-center border border-white/15 bg-asphalt-light text-chalk shadow-lg transition-colors hover:border-yellow hover:text-yellow sm:flex"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
