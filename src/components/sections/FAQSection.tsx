"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSanity } from "@/context/SanityContext";
import { SanityFAQ } from "@/types";

const staticFaqs = [
  {
    question: "What services does BoffinBlocks offer?",
    answer: "We specialize in end-to-end digital solutions, including custom software architecture, full-stack development, strategic UI/UX design, and cloud infrastructure optimization.",
  },
  {
    question: "How do you handle custom software architecture?",
    answer: "Our approach starts with a deep dive into your business logic. We design scalable, modular blocks that allow your system to evolve without technical debt.",
  },
  {
    question: "What is the typical project timeline?",
    answer: "Timelines vary depending on complexity, but most strategic MVP builds or architecture overhauls range from 4 to 12 weeks from discovery to deployment.",
  },
  {
    question: "How do you integrate with existing teams?",
    answer: "We act as a visionary extension of your team, integrating seamlessly into your existing workflows and tools to lead architectural design or supplement capacity.",
  },
  {
    question: "What technologies do you specialize in?",
    answer: "We are experts in the modern stack, focusing on React, Next.js, TypeScript, Node.js, and high-performance cloud providers like Vercel, AWS, and GCP.",
  },
  {
    question: "Why partner with BoffinBlocks?",
    answer: "We think outside the block. Our tactile, claymorphic approach to design combined with rigorous engineering results in digital products that feel physical, reliable, and premium.",
  },
];

import { IconHelp, IconArrowUpRight, IconMessageCircle } from "@tabler/icons-react";

interface FAQProps {
  faqs?: SanityFAQ[];
}

export function FAQ({ faqs: initialFaqs }: FAQProps) {
  const context = useSanity();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const cmsFaqs = initialFaqs || context?.faqs;
  const displayFaqs = (cmsFaqs && cmsFaqs.length > 0) ? cmsFaqs : staticFaqs;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 relative z-10 py-10 max-w-7xl mx-auto gap-4 transition-all duration-700">
      {displayFaqs.map((faq: SanityFAQ, index: number) => (
        <FAQItem
          key={index}
          faq={faq}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
          index={index}
        />
      ))}
    </div>
  );
}

function FAQItem({ 
  faq, 
  isOpen, 
  onClick,
  index 
}: { 
  faq: SanityFAQ; 
  isOpen: boolean; 
  onClick: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={cn(
        "flex flex-col p-6 md:p-10 relative group/feature rounded-[2rem] bg-white shadow-clay transition-all duration-500 cursor-pointer min-h-[200px] md:min-h-[320px]",
        "hover:scale-[1.02] hover:shadow-clay-hover hover:translate-y-[-8px]",
        isOpen && "shadow-clay-premium z-20"
      )}
    >
      {/* Clay Inset Shadows */}
      <div className={cn(
        "absolute inset-0 rounded-[2rem] shadow-clay-inset transition-all duration-500",
        isOpen ? "opacity-20" : "opacity-100"
      )} />
      
      {/* Decorative Brand Accent (Top left line) */}
      <div className={cn(
        "absolute left-0 top-6 md:top-10 h-8 w-1 rounded-tr-full rounded-br-full bg-slate-200 transition-all duration-300",
        isOpen || "group-hover/feature:bg-brand-violet group-hover/feature:h-12",
        isOpen && "bg-brand-violet h-16 scale-y-110"
      )} />

      <div className="mb-4 relative z-10 flex justify-between items-start">
        <div className={cn(
          "w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-clay relative",
          isOpen ? "bg-brand-violet text-white" : "bg-slate-50 text-brand-violet/40"
        )}>
          {isOpen ? <IconMessageCircle className="w-5 h-5 md:w-6 md:h-6" /> : <IconHelp className="w-5 h-5 md:w-6 md:h-6" />}
        </div>
        <span className={cn(
          "text-sm font-black tracking-tighter opacity-10 transition-opacity",
          isOpen && "opacity-30 text-brand-violet"
        )}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex-grow flex flex-col justify-start relative z-10">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-lg md:text-xl font-bold tracking-tight text-black leading-snug mb-3 md:mb-4 group-hover/feature:text-brand-violet transition-colors">
                {faq.question}
              </h3>
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col h-full"
            >
              <p className="text-sm font-medium text-black/60 leading-relaxed italic mb-4">
                {faq.answer}
              </p>
              <div className="mt-auto flex gap-2">
                <div className="w-8 h-1 rounded-full bg-brand-violet" />
                <div className="w-2 h-1 rounded-full bg-brand-violet/20" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!isOpen && (
        <div className="mt-6 relative z-10 flex justify-end">
          <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover/feature:opacity-100 transition-all duration-500 scale-50 group-hover/feature:scale-100">
            <IconArrowUpRight className="w-4 h-4 text-brand-violet" />
          </div>
        </div>
      )}
    </motion.div>
  );
}
