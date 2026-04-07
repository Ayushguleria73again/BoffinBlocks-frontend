"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const steps = [
  {
    id: "01",
    title: "Discovery",
    description: "Deep dive into your vision and architectural needs.",
    color: "bg-primary",
  },
  {
    id: "02",
    title: "Strategy",
    description: "Drafting the scalable blueprint of your digital future.",
    color: "bg-brand-teal",
  },
  {
    id: "03",
    title: "Design",
    description: "Visualizing the blocks through high-fidelity prototypes.",
    color: "bg-brand-rose",
  },
  {
    id: "04",
    title: "Launch",
    description: "High-performance deployment to global markets.",
    color: "bg-brand-blue",
  },
];

export function ProcessSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative max-w-7xl mx-auto pt-10">
      {/* Connector Line (Desktop Only) */}
      <div className="hidden md:block absolute top-[2.25rem] left-[10%] right-[10%] h-0.5 bg-slate-100 -z-10" />
      
      {steps.map((step, index) => (
        <motion.div 
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col items-center text-center group"
        >
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mb-6 transition-all group-hover:scale-110 shadow-clay-premium relative",
            step.id === "01" ? "bg-primary" : 
            step.id === "02" ? "bg-brand-blue" :
            step.id === "03" ? "bg-brand-rose" : "bg-primary/90",
            "after:absolute after:inset-0 after:rounded-full after:shadow-clay-primary-inset after:pointer-events-none"
          )}>
            {step.id}
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-950 tracking-tight">{step.title}</h3>
          <p className="text-sm text-slate-500 font-medium px-4 leading-relaxed">{step.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

// Real 'cn' is now imported from '@/lib/utils' at the top
