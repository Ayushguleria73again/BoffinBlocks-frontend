"use client";
import React from "react";
import { motion } from "framer-motion";
import { IconRocket, IconTarget, IconEye, IconUsers } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

const values = [
  {
    title: "Think Outside the Blocks",
    description: "We don't follow the crowd. We challenge the digital status quo by building structurally unique and visually stunning architectures.",
    icon: <IconRocket className="w-8 h-8 text-primary" />,
  },
  {
    title: "Precision Engineering",
    description: "Our specialized expertise ensures that every line of code is intentional, performant, and built for visionary scale.",
    icon: <IconTarget className="w-8 h-8 text-primary" />,
  },
  {
    title: "Transparent Collaboration",
    description: "No black boxes. You have direct access to our architects, ensuring your vision is translated into code without compromise.",
    icon: <IconUsers className="w-8 h-8 text-primary" />,
  },
  {
    title: "Unwavering Vision",
    description: "We build for the future. Our digital solutions are designed to evolve and scale with your company's growing ambitions.",
    icon: <IconEye className="w-8 h-8 text-primary" />,
  },
];

export function AboutClient() {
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
      <div className="absolute top-0 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-secondary/5 rounded-full blur-[150px] -z-10" />

      <div className="container mx-auto max-w-6xl relative z-10 px-4">
        {/* Centered Hero Header */}
        <div className="flex flex-col items-center mb-32 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Our Story
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            Think outside the <span className="text-primary italic">Blocks</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif"
          >
            &quot;BoffinBlocks was born from a simple realization: the digital world is tired of cookie-cutter solutions. We exist to architect the unique.&quot;
          </motion.p>
        </div>

        {/* Mission Statement - Minimal Hero Style */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-40">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 tracking-tighter italic">
              Our <span className="text-primary">Mission</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed font-medium">
              We empower visionaries by building digital architectures that are as bold as their ideas. Through a combination of technical precision and creative audacity, we turn complex requirements into elegant, high-performance blocks of code.
            </p>
            <div className="flex gap-10 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">50+</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Blocks Built</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">100%</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client Success</div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-[2.5rem] shadow-clay-premium relative group transition-all"
          >
             <div className="aspect-video bg-slate-50/50 rounded-[2rem] shadow-clay-inset flex items-center justify-center p-8 relative overflow-hidden backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                <p className="text-xl font-bold text-slate-950 text-center relative z-10 italic leading-relaxed font-serif">
                  &quot;Architecting the future, one block at a time.&quot;
                </p>
             </div>
             <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem]" />
          </motion.div>
        </div>

        {/* Global Strategy - Redesigned Philosophy Cards */}
        <div className="mb-40">
           <div className="flex flex-col items-center mb-20 text-center">
             <div className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-6">
               <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
               Strategy
             </div>
             <h2 className="text-4xl md:text-6xl font-bold text-slate-950 tracking-tighter">
               Our Architectural <span className="text-primary italic">Philosophy</span>
             </h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-10 rounded-[2.5rem] shadow-clay-premium relative group transition-all duration-500 hover:shadow-clay-hover"
                >
                  <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem]" />
                  <div className="mb-6 p-4 w-fit rounded-2xl bg-slate-50/50 shadow-clay-inset group-hover:scale-110 transition-transform duration-500 text-primary">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-950 mb-4 tracking-tight italic">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 text-base leading-relaxed font-medium">
                    {value.description}
                  </p>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Unified Call to Action */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-20 md:mt-40 text-center p-8 md:p-20 rounded-[2.5rem] md:rounded-[3.5rem] bg-white border border-slate-100 shadow-clay-premium relative overflow-hidden group"
        >
           <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem] md:rounded-[3.5rem]" />
           <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 md:mb-8 tracking-tighter italic text-slate-950 px-2">Ready to join the vision?</h2>
              <p className="text-slate-600 text-base md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto italic leading-relaxed font-serif">
                Whether you&apos;re a client with a dream or an architect looking for a home, we&apos;d love to hear from you.
              </p>
              <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6">
                 <Button variant="clay" asChild className="h-14 md:h-16 w-full md:w-auto px-8 md:px-10 rounded-2xl text-base md:text-xl font-bold">
                    <a href="/contact">Partner With Us</a>
                 </Button>
                 <Button variant="clayOutline" asChild className="h-14 md:h-16 w-full md:w-auto px-8 md:px-10 rounded-2xl text-base md:text-xl font-bold">
                    <a href="/careers">View Open Roles</a>
                 </Button>
              </div>
           </div>
        </motion.div>
      </div>
    </main>
  );
}
