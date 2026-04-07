"use client";
import React from "react";
import { motion } from "framer-motion";
import { IconRocket, IconCircleCheck, IconArrowRight, IconChartLine, IconMessageDots, IconLayersIntersect } from "@tabler/icons-react";

const evolutionaryNodes = [
  {
    version: "Phase: Interaction",
    date: "Current Focus",
    title: "Refining the Human-Block Interface",
    description: "We are currently perfecting our 'Hover-Blur' and 'Clay-Shine' interactions. This phase is about making the digital blocks feel more tactile and intuitive for your end-users.",
    icon: <IconMessageDots size={28} className="text-secondary" />,
  },
  {
    version: "Phase: Stability",
    date: "Recent Milestone",
    title: "Universal SSR & Memory Hardening",
    description: "Successfully implemented dynamic server-rendered architectures project-wide. This ensures that your platform is always fresh, fast, and technically robust at any scale.",
    icon: <IconLayersIntersect size={28} className="text-secondary" />,
  },
  {
    version: "Phase: Foundation",
    date: "The Bedrock",
    title: "Claymorphic Core Launch",
    description: "The birth of the BoffinBlocks design language. Establishing the tactile, visionary aesthetic that defines our collaborative projects.",
    icon: <IconRocket size={28} className="text-secondary" />,
  },
];

export function UpdatesClient() {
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

      <div className="container mx-auto max-w-5xl relative z-10 px-4">
        {/* Centered Hero Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8"
          >
            <IconChartLine size={12} className="text-primary" />
            Continuous Evolution
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            Evolutionary <span className="text-primary italic">Roadmap</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif"
          >
            &quot;BoffinBlocks doesn&apos;t just update; we evolve alongside your unique visionary journey.&quot;
          </motion.p>
        </div>

        {/* Evolutionary Nodes - High Fidelity Cards */}
        <div className="space-y-12">
          {evolutionaryNodes.map((node, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-clay-premium relative overflow-hidden group transition-all duration-500 hover:shadow-clay-hover border border-white/60"
            >
              <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem]" />
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
                   <div className="flex items-center gap-6">
                      <div className="p-4 rounded-2xl bg-slate-50/50 shadow-clay-inset text-secondary transition-transform duration-500 group-hover:scale-110">
                        {node.icon}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1 block">
                          {node.date}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-950 uppercase tracking-tighter italic">
                          {node.version}
                        </h3>
                      </div>
                   </div>
                   <div className="flex items-center gap-2 text-primary font-bold transition-all shadow-clay-inset bg-slate-50/50 px-4 py-1.5 rounded-full border border-slate-100 text-xs">
                      Status: Verified <IconCircleCheck size={16} className="text-primary" />
                   </div>
                </div>
                
                <h2 className="text-2xl md:text-4xl font-bold text-slate-950 mb-6 tracking-tight leading-tight italic">
                  {node.title}
                </h2>
                <p className="text-slate-600 leading-relaxed text-base md:text-xl max-w-4xl italic font-medium font-serif">
                  &quot;{node.description}&quot;
                </p>
              </div>
              
              {/* Subtle Indicator */}
              <div className="absolute bottom-10 right-10 w-12 h-12 bg-slate-50/50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 rotate-45 shadow-clay-inset">
                 <IconArrowRight className="text-primary -rotate-45" size={20} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-40 text-center">
           <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-loose">
             Current Architecture Version: v1.2.0-visionary <br /> 
             Next Sync: Weekly Architectural Briefing
           </p>
        </div>
      </div>
    </main>
  );
}
