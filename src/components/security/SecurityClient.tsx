"use client";
import React from "react";
import { motion } from "framer-motion";
import { IconShieldCheck, IconEyeOff, IconServer, IconKey, IconCloudLock } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

const securityWorkflow = [
  {
    title: "Secure by Design",
    description: "We don't 'add' security. We architect it into the very first block. Every line of code is written with a zero-trust mindset from day zero.",
    icon: <IconShieldCheck className="w-8 h-8 text-secondary" />,
  },
  {
    title: "Isolated Digital Environments",
    description: "Your architecture is isolated. We use hardware-level separation to ensure that your proprietary innovation stays yours, alone.",
    icon: <IconCloudLock className="w-8 h-8 text-secondary" />,
  },
  {
    title: "Continuous Hardening",
    description: "Security is a marathon. We perform automated daily audits and manual bi-weekly reviews to harden your infrastructure against evolving threats.",
    icon: <IconServer className="w-8 h-8 text-secondary" />,
  },
  {
    title: "Total Transparency",
    description: "You have real-time visibility into your security posture. No hidden backdoors, no mystery-meat code. Just total, verified protection.",
    icon: <IconEyeOff className="w-8 h-8 text-secondary" />,
  },
];

export function SecurityClient() {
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
            <IconKey size={12} className="text-primary" />
            Fortress Engineering
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            Protecting your <span className="text-primary italic">vision</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif"
          >
            &quot;Security is the bedrock upon which visionaries build their legacy.&quot;
          </motion.p>
        </div>

        {/* Security Workflow - High Fidelity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-44">
          {securityWorkflow.map((step, index) => (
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
           <h2 className="text-3xl md:text-5xl font-bold text-slate-950 mb-8 tracking-tighter italic px-4">Want a custom security blueprint?</h2>
           <p className="text-slate-600 text-lg md:text-xl mb-12 italic leading-relaxed max-w-xl mx-auto font-serif">
              Our architects can design a bespoke security framework tailored to your specific digital ecosystem.
           </p>
           <Button variant="clay" asChild className="h-16 w-full md:w-auto px-10 rounded-2xl text-xl font-bold">
              <a href="/contact">Architect Security</a>
           </Button>
        </motion.div>
      </div>
    </main>
  );
}
