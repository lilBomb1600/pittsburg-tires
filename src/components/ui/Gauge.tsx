"use client";

import { motion } from "framer-motion";

export function Gauge({ percent, label, value }: { percent: number; label: string; value: string }) {
  const radius = 54;
  const circumference = Math.PI * radius;
  const offset = circumference * (1 - percent / 100);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[64px] w-[128px] overflow-hidden">
        <svg viewBox="0 0 128 64" className="h-full w-full">
          <path
            d="M 10 62 A 54 54 0 0 1 118 62"
            fill="none"
            stroke="rgba(23,25,29,0.15)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <motion.path
            d="M 10 62 A 54 54 0 0 1 118 62"
            fill="none"
            stroke="#17191d"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
        </svg>
      </div>
      <p className="font-display -mt-1 text-3xl font-bold text-asphalt sm:text-4xl">{value}</p>
      <p className="mt-1 text-center text-xs font-semibold uppercase tracking-wide text-asphalt/70">{label}</p>
    </div>
  );
}
