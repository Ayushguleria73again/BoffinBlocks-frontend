"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { IconTarget, IconCpu, IconCloud, IconExternalLink, IconHelp } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { SanityProject } from "@/types";
import { urlFor } from "@/lib/sanity";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu: IconCpu,
  Target: IconTarget,
  Cloud: IconCloud,
};

interface WorkClientProps {
  projects: SanityProject[];
}

export function WorkClient({ projects }: WorkClientProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Architectural Portfolio
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            Success Stories in <span className="text-primary italic">Blocks</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif"
          >
            &quot;We don&apos;t just build apps; we architect digital legacies for visionaries who refuse to stay within the lines.&quot;
          </motion.p>
        </div>

        {/* Project Showcase Grid */}
        <div className="grid grid-cols-1 gap-12 md:gap-24">
          {projects.map((project, index) => {
            const IconComponent = iconMap[project.iconName || ""] || IconHelp;
            const imageUrl = project.image ? urlFor(project.image).url() : "/placeholder-project.png";

            return (
              <motion.div
                key={project._id || index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
                  {/* Project Image - Large Claymorphic Card */}
                  <div className="relative aspect-video rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-clay-premium group-hover:shadow-clay-hover transition-all duration-500 order-2 md:order-1">
                     <div className="absolute inset-0 shadow-clay-inset z-10 pointer-events-none" />
                     <Image 
                       src={imageUrl} 
                       alt={project.title}
                       fill
                       className="object-cover transition-transform duration-700 group-hover:scale-105"
                     />
                  </div>

                  {/* Project Info */}
                  <div className="space-y-6 md:space-y-8 order-1 md:order-2">
                     <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 shadow-clay-inset text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
                        <IconComponent className="w-6 h-6 text-secondary" />
                        {project.category}
                     </div>

                     <h2 className="text-3xl md:text-5xl font-bold text-slate-950 tracking-tighter italic">
                        {project.title}
                     </h2>

                     <p className="text-slate-600 text-lg md:text-xl font-medium leading-relaxed font-serif italic text-pretty">
                        &quot;{project.description}&quot;
                     </p>

                     <div className="flex flex-wrap gap-2">
                        {(project.tags || []).map((tag) => (
                          <span key={tag} className="px-4 py-1.5 rounded-full bg-slate-50 text-[10px] font-bold text-slate-400 border border-slate-100 shadow-sm uppercase tracking-widest">
                            {tag}
                          </span>
                        ))}
                     </div>

                     <div className="flex items-center gap-10 pt-4">
                        <div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Architectural Result</span>
                          <span className="text-xl font-bold text-primary italic tracking-tight">{project.results}</span>
                        </div>
                        <Button variant="clay" size="icon" className="w-12 h-12 rounded-xl group/btn" onClick={scrollToTop}>
                           <IconExternalLink size={20} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </Button>
                     </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer CTA - Modern Hero Grid */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-40 text-center p-14 md:p-20 rounded-[3.5rem] bg-white border border-slate-100 shadow-clay-premium relative overflow-hidden group"
        >
           <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[3.5rem]" />
           <h2 className="text-3xl md:text-5xl font-bold text-slate-950 mb-8 tracking-tighter italic px-4">Ready to architect your own story?</h2>
           <p className="text-slate-600 text-lg md:text-xl mb-12 italic leading-relaxed max-w-xl mx-auto font-serif">
              Let&apos;s build the structural blocks that define your digital legacy.
           </p>
           <Button variant="clay" asChild className="h-16 w-full md:w-auto px-10 rounded-2xl text-xl font-bold">
              <a href="/contact">Architect Your Vision</a>
           </Button>
        </motion.div>

        <div className="mt-20 text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest">
           Visionary Showcase | v2026.04.02
        </div>
      </div>
    </main>
  );
}
