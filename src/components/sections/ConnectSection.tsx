"use client";
import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WhatsApp } from "dicons";
import { cn } from "@/lib/utils";

export function Connect() {
  return (
    <section className="w-full py-12 px-4 bg-white relative overflow-hidden" id="contact">
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full bg-slate-50 rounded-[3.5rem] p-10 md:p-20 relative overflow-hidden shadow-clay-premium border border-white/50"
        >
          {/* Animated Background Blob inside the card */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-1/2 -right-1/4 w-[60rem] h-[60rem] bg-brand-gradient rounded-full blur-[120px] pointer-events-none"
          />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
            {/* Left Content - 60% */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-6"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Connect
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl font-bold text-slate-950 tracking-tighter leading-[1.05]"
              >
                Ready to build <br className="hidden md:block" />
                <span className="bg-brand-gradient bg-clip-text text-primary italic">something</span> unique?
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-8 text-slate-600 max-w-lg text-lg md:text-xl font-medium leading-relaxed"
              >
                Let&apos;s transform your visionary ideas into precise, high-performance digital reality. Feel free to reach out!
              </motion.p>
            </div>

            {/* Right Group - Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center gap-8 min-w-[320px]"
            >
              <Link href="https://cal.com/aliimam/designali" target="_blank" className="w-full">
                <Button variant="clay" className="w-full rounded-[2rem] px-10 h-20 text-2xl font-bold transition-all gap-4 group">
                  <Phone className="h-6 w-6 transition-transform group-hover:rotate-12" />
                  Call now
                </Button>
              </Link>

              <div className="flex items-center gap-6 w-full justify-center">
                <Button 
                  asChild 
                  variant="clayOutline" 
                  className="rounded-[2rem] h-20 flex-1 flex items-center justify-center p-0"
                >
                  <Link href="mailto:contact@designali.in" target="_blank">
                    <Mail className="h-7 w-7 text-slate-400 transition-colors group-hover:text-primary" />
                  </Link>
                </Button>
                
                <Button 
                  asChild 
                  variant="clayOutline" 
                  className="rounded-[2rem] h-20 flex-1 flex items-center justify-center p-0"
                >
                  <Link href="https://wa.me/917678432186" target="_blank">
                    <WhatsApp className="h-7 w-7 text-emerald-500/80 transition-colors group-hover:text-emerald-500" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
