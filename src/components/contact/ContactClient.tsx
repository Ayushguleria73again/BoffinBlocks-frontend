"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { IconMail, IconBrandLinkedin, IconBrandTwitter, IconSend, IconArrowRight } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

export function ContactClient() {
  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20 relative flex flex-col items-center overflow-x-hidden pb-40 pt-0 md:pt-30">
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-secondary/5 rounded-full blur-[150px] -z-10" />

      <div className="container mx-auto max-w-5xl relative z-10 px-4">
        {/* Centered Hero Header */}
        <div className="flex flex-col items-center mb-32 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Direct Architect Access
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none"
          >
            Architect your <span className="text-primary italic">Vision</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-base md:text-lg max-xl mx-auto italic font-medium leading-relaxed font-serif text-pretty"
          >
            &quot;We don&apos;t have account managers. You speak directly to the builders. Let&apos;s start the conversation.&quot;
          </motion.p>
        </div>

        <div className="flex flex-col items-center gap-16">
           {/* Immersive Contact Form Card */}
           <motion.div 
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="w-full max-w-2xl bg-white p-8 md:p-10 rounded-[2.5rem] shadow-clay-premium relative overflow-hidden group border border-white/60"
           >
              <div className="absolute inset-0 shadow-clay-inset pointer-events-none" />
              <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                       <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4">Full Name</label>
                       <input 
                         type="text" 
                         placeholder="Visionary Architect"
                         className="w-full px-6 py-4 rounded-2xl bg-slate-50/50 border border-slate-100 shadow-clay-inset outline-none focus:ring-2 focus:ring-primary/20 text-slate-950 transition-all font-medium text-sm"
                       />
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4">Email Address</label>
                       <input 
                         type="email" 
                         placeholder="vision@boffin.blocks"
                         className="w-full px-6 py-4 rounded-2xl bg-slate-50/50 border border-slate-100 shadow-clay-inset outline-none focus:ring-2 focus:ring-primary/20 text-slate-950 transition-all font-medium text-sm"
                       />
                    </div>
                 </div>
                 <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4">Your Vision</label>
                    <textarea 
                      rows={3}
                      placeholder="Which blocks are you looking to build?"
                      className="w-full px-6 py-5 rounded-2xl bg-slate-50/50 border border-slate-100 shadow-clay-inset outline-none focus:ring-2 focus:ring-primary/20 text-slate-950 transition-all font-medium resize-none text-sm"
                    />
                 </div>
                 <Button variant="clay" className="w-full h-16 rounded-2xl text-xl font-bold flex items-center justify-center gap-4 group transition-all">
                    Architect the Future <IconSend className="group-hover:translate-x-2 transition-transform h-6 w-6" />
                 </Button>
              </form>
           </motion.div>

           {/* Minimal Horizontal Ecosystem Bar */}
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5 }}
             className="flex flex-wrap items-center justify-center gap-4 md:gap-8 py-8"
           >
              {[
                { icon: <IconMail size={20} />, name: "Email", value: "hello@boffinblocks.io", href: "mailto:hello@boffinblocks.io" },
                { icon: <IconBrandLinkedin size={20} />, name: "LinkedIn", value: "boffin-blocks", href: "#" },
                { icon: <IconBrandTwitter size={20} />, name: "Twitter / X", value: "@boffinblocks", href: "#" }
              ].map((item, i) => (
                <Link 
                 key={i}
                 href={item.href}
                 className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-100 shadow-clay-inset hover:shadow-clay transition-all group"
                >
                   <div className="text-secondary group-hover:scale-110 transition-transform">
                     {item.icon}
                   </div>
                   <span className="text-sm font-bold text-slate-950 tracking-tight">{item.value}</span>
                </Link>
              ))}
           </motion.div>
        </div>

        {/* Footer Link - Minimal */}
        <div className="mt-24 text-center">
           <Link href="/#faq" className="group inline-flex items-center gap-3 text-slate-400 hover:text-primary transition-colors font-bold uppercase tracking-widest text-[10px]">
              Need structural answers? <span className="text-primary group-hover:translate-x-2 transition-transform">Get FAQ <IconArrowRight size={14} className="inline" /></span>
           </Link>
        </div>
      </div>
    </main>
  );
}
