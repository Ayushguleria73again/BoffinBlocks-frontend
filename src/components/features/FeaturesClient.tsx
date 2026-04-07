"use client";
import React from "react";
import { motion } from "framer-motion";
import { IconUsers, IconHierarchy, IconRepeat, IconTarget, IconUsersGroup } from "@tabler/icons-react";

const processSteps = [
  {
    title: "1. Architecting the Vision",
    description: "We don't just take requirements; we co-create architectures. You bring the vision, we bring the architectural expertise to make it structurally sound.",
    icon: <IconHierarchy size={32} className="text-secondary" />,
  },
  {
    title: "2. Atomic Development",
    description: "We build in high-fidelity 'blocks'. Every week, you see progress that you can touch and interact with, ensuring the final product matches your dream.",
    icon: <IconTarget size={32} className="text-secondary" />,
  },
  {
    title: "3. Direct Expert Access",
    description: "No middle-men. You communicate directly with the architects. This ensures that every line of code aligns with your strategic objectives.",
    icon: <IconUsers size={32} className="text-secondary" />,
  },
  {
    title: "4. Evolutionary Growth",
    description: "We don't just ship and leave. We maintain a continuous feedback loop, evolving your digital architecture as your company scales and adapts.",
    icon: <IconRepeat size={32} className="text-secondary" />,
  },
];

export function FeaturesClient() {
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20 relative flex flex-col items-center overflow-x-hidden pb-40 pt-10 md:pt-30">
      {/* Background Hero Grid */}
      <div className="absolute inset-x-0 top-0 h-[1000px] bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />

      {/* Decorative Side Blurs */}
      <div 
        className="hidden md:block fixed top-0 left-0 bottom-0 w-20 md:w-40 lg:w-64 z-[90] pointer-events-none bg-white/40 backdrop-blur-xl" 
        style={{ maskImage: 'linear-gradient(to right, black, transparent)', WebkitMaskImage: 'linear-gradient(to right, black, transparent)' }}
      />
      <div 
        className="hidden md:block fixed top-0 right-0 bottom-0 w-20 md:w-40 lg:w-64 z-[90] pointer-events-none bg-white/40 backdrop-blur-xl" 
        style={{ maskImage: 'linear-gradient(to left, black, transparent)', WebkitMaskImage: 'linear-gradient(to left, black, transparent)' }}
      />
      
      {/* Background Mesh Glows */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-primary/15 rounded-full blur-[100px] -z-10" />
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto max-w-6xl relative z-10 px-4">
        {/* Centered Hero Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8"
          >
            <IconUsersGroup size={12} className="text-primary" />
            Human-Centric Engineering
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            How we work <span className="text-primary italic">with you</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif"
          >
            &quot;We don&apos;t just build blocks; we build partnerships that empower digital visionaries.&quot;
          </motion.p>
        </div>

        {/* Process Steps - High Fidelity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-clay-premium relative overflow-hidden group transition-all duration-500 hover:shadow-clay-hover border border-white/60"
            >
              <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem]" />
              <div className="flex flex-col gap-6 relative z-10">
                <div className="p-4 w-fit rounded-2xl bg-slate-50/50 shadow-clay-inset group-hover:scale-110 transition-transform duration-500 text-secondary">
                  {step.icon}
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-950 tracking-tight italic">
                    {step.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-base font-medium font-serif italic text-pretty">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer CTA - Modern Hero Grid */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-40 text-center p-14 md:p-20 rounded-[3.5rem] bg-white border border-slate-100 shadow-clay-premium relative overflow-hidden group"
        >
           <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[3.5rem]" />
           <h2 className="text-3xl md:text-5xl font-bold text-slate-950 mb-8 tracking-tighter italic px-4">Ready to architect your vision?</h2>
           <p className="text-slate-600 text-lg md:text-xl mb-12 italic leading-relaxed max-w-xl mx-auto font-serif">
              Experience the BoffinBlocks difference through a direct consultation with our lead architects.
           </p>
           <a href="/contact" className="inline-flex h-16 w-full md:w-auto px-10 items-center justify-center bg-slate-950 text-white rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-clay-premium">
              Start the Collaboration
           </a>
        </motion.div>
      </div>
    </main>
  );
}
