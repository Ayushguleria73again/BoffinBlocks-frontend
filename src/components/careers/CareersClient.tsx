"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { IconBriefcase, IconMapPin, IconArrowRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { SanityJob } from "@/types";

const staticPositions = [
  {
    title: "Lead Digital Architect",
    location: "Remote / Hybrid",
    type: "Full-time",
    description: "We're looking for an architect who can translate complex visions into structural, high-performance blocks. Expertise in Next.js and system design is essential.",
  },
  {
    title: "Tactile UI Engineer",
    location: "Remote",
    type: "Full-time",
    description: "Help us refine the 'Human-Block Interface'. You'll be responsible for creating the high-end interactions and claymorphic aesthetics that define our brand.",
  },
  {
    title: "Senior Full-Stack Engineer",
    location: "Global",
    type: "Contract",
    description: "Join our core engineering team as a specialized Systems Architect. You'll dive deep into visionary projects and build the foundation for our next-gen blocks.",
  },
];

interface CareersClientProps {
  jobs: SanityJob[];
}

export function CareersClient({ jobs }: CareersClientProps) {
  const displayPositions = jobs && jobs.length > 0 ? jobs : staticPositions;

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
        <div className="flex flex-col items-center mb-32 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Careers @ BoffinBlocks
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            Build the visionary <span className="text-primary italic">Future</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif"
          >
            &quot;We don&apos;t hire employees; we recruit architects of the digital era. Join us in breaking the blocks.&quot;
          </motion.p>
        </div>

        {/* Culture Grid - Redesigned Minimal Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-44">
           {[
             { title: "Architectural Autonomy", desc: "We trust our architects. You have the freedom to design and build in a way that respects the vision and the craft." },
             { title: "Continuous Hardening", desc: "Just like our code, we believe in continuous self-improvement. We provide the tools and time you need to grow." },
             { title: "Visionary Projects", desc: "No boring work. We partner with the most ambitious startups and companies to build what hasn't been built before." }
           ].map((item, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-10 rounded-[2.5rem] shadow-clay-premium relative group overflow-hidden transition-all duration-500 hover:shadow-clay-hover"
             >
                <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem]" />
                <h3 className="text-xl font-bold text-slate-950 mb-4 tracking-tight italic">{item.title}</h3>
                <p className="text-slate-600 font-medium leading-relaxed text-sm">{item.desc}</p>
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
             </motion.div>
           ))}
        </div>

        {/* Job Listings - Refined High-Fidelity Cards */}
        <div className="space-y-8">
          <div className="flex flex-col items-center mb-16 text-center">
             <div className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-4">
               <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
               Ecosystem
             </div>
             <h2 className="text-3xl md:text-5xl font-bold text-slate-950 tracking-tighter italic">Open <span className="text-primary">Positions</span></h2>
          </div>

          {displayPositions.map((job, index) => (
            <motion.div 
              key={(job as any)._id || index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-clay-premium relative group overflow-hidden transition-all duration-500 hover:shadow-clay-hover border border-white/60"
            >
              <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem]" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
                 <div className="space-y-4">
                    <div className="flex flex-wrap gap-3 items-center">
                       <span className="px-4 py-1 rounded-full bg-slate-50/50 border border-slate-100 text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 shadow-clay-inset">
                          <IconBriefcase size={10} /> {job.type}
                       </span>
                       <span className="px-4 py-1 rounded-full bg-slate-50/50 border border-slate-100 text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 shadow-clay-inset">
                          <IconMapPin size={10} /> {job.location}
                       </span>
                    </div>
                    <h3 className="text-2xl md:text-4xl font-bold text-slate-950 tracking-tighter">
                       {job.title}
                    </h3>
                    <p className="text-slate-600 text-base md:text-lg max-w-2xl font-medium italic font-serif">
                       &quot;{job.description}&quot;
                    </p>
                 </div>
                 <div className="shrink-0">
                    <Button variant="clay" asChild className="w-16 h-16 rounded-full flex items-center justify-center p-0">
                       <Link href="/contact"><IconArrowRight size={24} /></Link>
                    </Button>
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
           className="mt-20 md:mt-40 text-center p-8 md:p-20 rounded-[2.5rem] md:rounded-[3.5rem] bg-white border border-slate-100 shadow-clay-premium group"
        >
           <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[2.5rem] md:rounded-[3.5rem]" />
           <h2 className="text-2xl md:text-5xl font-bold text-slate-950 mb-6 md:mb-8 tracking-tighter italic">Don&apos;t see your role?</h2>
           <p className="text-slate-600 text-base md:text-xl mb-10 md:mb-12 italic leading-relaxed max-w-xl mx-auto font-serif">
              We&apos;re always looking for brilliant architects. If you have a unique vision, we want to see it.
           </p>
           <Button variant="clay" asChild className="h-14 md:h-16 w-full md:w-auto px-6 md:px-10 rounded-2xl text-base md:text-xl font-bold">
              <a href="mailto:careers@boffinblocks.io">Send an Open Application</a>
           </Button>
        </motion.div>
      </div>
    </main>
  );
}
