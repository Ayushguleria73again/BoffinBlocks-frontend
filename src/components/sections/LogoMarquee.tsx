"use client";

import React from "react";
import { motion } from "framer-motion";

const partners = [
  "STRATOSPHERE",
  "CYBERLINK",
  "NEBULA",
  "QUANTUM",
  "AURORA",
  "VELOCITY",
  "PRISM",
  "VORTEX",
];

export function LogoMarquee() {
  return (
    <section className="w-full py-10 overflow-hidden">
      <div className="container mx-auto px-4 mb-8 text-center">
        <p className="text-xs font-bold tracking-widest text-black/40 uppercase">
          Trusted by Innovative Teams Globally
        </p>
      </div>
      <div className="relative flex overflow-x-hidden">
        <motion.div
          className="flex whitespace-nowrap animate-marquee"
          animate={{
            x: [0, -1035],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...partners, ...partners].map((partner, index) => (
            <span
              key={index}
              className="mx-12 text-2xl md:text-4xl font-black text-[#7ca9dc] hover:text-brand-violet transition-colors cursor-default select-none tracking-tighter"
            >
              {partner}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
