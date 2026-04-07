"use client";
import React from "react";
import { motion } from "framer-motion";
import { IconCode, IconTerminal2, IconWebhook, IconDatabase, IconCpu } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

const integrationWorkflow = [
  {
    title: "1. Rapid Integration",
    description: "Our API is designed for speed. Your team can be up and running in minutes, not days. We provide idiomatic SDKs that speak your language.",
    icon: <IconTerminal2 size={32} className="text-secondary" />,
    label: "Developer First",
  },
  {
    title: "2. Real-time Synchronization",
    description: "Use our robust Webhook system to keep your platform in perfect sync with your BoffinBlocks architecture. Instant updates for visionary moves.",
    icon: <IconWebhook size={32} className="text-secondary" />,
    label: "Always-On",
  },
  {
    title: "3. Scalable Data Gravity",
    description: "Our API scales with your ambitions. Whether you're handling 10 requests or 10 million, our infrastructure maintains constant 'data gravity'.",
    icon: <IconDatabase size={32} className="text-secondary" />,
    label: "Infinite Scale",
  },
  {
    title: "4. Architectural Extensibility",
    description: "Build your own custom logic on top of our blocks. Our API isn't a silo; it's a foundation for your own innovation.",
    icon: <IconCpu size={32} className="text-secondary" />,
    label: "Open Foundation",
  },
];

export function ApiClient() {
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
            <IconCode size={12} className="text-primary" />
            Empowering Developers
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            Seamless <span className="text-primary italic">Integration</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif"
          >
            &quot;The BoffinBlocks API is not just a tool; it is a force multiplier for your engineering team.&quot;
          </motion.p>
        </div>

        {/* Integration Workflow - High Fidelity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {integrationWorkflow.map((step, index) => (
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
                <div className="flex justify-between items-start">
                  <div className="p-4 rounded-2xl bg-slate-50/50 shadow-clay-inset group-hover:scale-110 transition-transform duration-500 text-secondary">
                    {step.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50 px-4 py-1.5 rounded-full border border-slate-100 shadow-sm">
                    {step.label}
                  </span>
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

        {/* SDK Box & Final CTA */}
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-40 text-center p-14 md:p-20 rounded-[3.5rem] bg-white border border-slate-100 shadow-clay-premium relative overflow-hidden group"
        >
           <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-[3.5rem]" />
           
           <div className="inline-block p-1 bg-slate-100/50 rounded-full shadow-clay-inset mb-12">
             <div className="flex items-center gap-4 px-8 py-4 bg-white rounded-full shadow-clay-premium border border-slate-100">
                <IconTerminal2 className="text-primary animate-pulse" size={18} />
                <code className="text-slate-950 font-mono text-sm md:text-base font-bold tracking-tight">npm i @boffinblocks/sdk</code>
             </div>
           </div>
           
           <h2 className="text-3xl md:text-5xl font-bold text-slate-950 mb-8 tracking-tighter italic px-4 leading-tight">Need a custom integration review?</h2>
           <p className="text-slate-600 text-lg md:text-xl mb-12 italic leading-relaxed max-w-xl mx-auto font-serif">
              Our architects can design a bespoke integration strategy tailored to your engineering ecosystem.
           </p>
           <Button variant="clay" asChild className="h-16 w-full md:w-auto px-10 rounded-2xl text-xl font-bold">
              <a href="/contact">Architect Integration</a>
           </Button>
        </motion.div>
      </div>
    </main>
  );
}
