import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | BoffinBlocks",
  description: "Learn how BoffinBlocks uses cookies to enhance your browsing experience.",
};

const sections = [
  {
    title: "1. What are Cookies?",
    content: "Cookies are small text files that are stored on your device when you visit a website. They are used to remember your preferences and improve your overall browsing experience.",
  },
  {
    title: "2. How We Use Cookies",
    content: "We use cookies to understand how you interact with our site, and to remember your preferences. This helps us to provide you with a more personalized experience.",
  },
  {
    title: "3. Types of Cookies We Use",
    content: "We use essential cookies for the site to function, and analytical cookies to understand our audience. We do not use any third-party tracking cookies.",
  },
  {
    title: "4. Managing Cookies",
    content: "You can manage or delete cookies at any time through your browser settings. However, disabling cookies may affect your experience on BoffinBlocks.",
  },
  {
    title: "5. Updates to This Policy",
    content: "We may update our Cookie Policy from time to time. We will notify you of any changes by posting the new policy on this page.",
  },
];

export default function CookiePolicyPage() {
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

      <div className="container mx-auto max-w-4xl relative z-10 px-4">
        {/* Centered Hero Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Digital Memory
          </div>
          
          <h1 className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none">
            Cookie <span className="text-primary italic">Policy</span>
          </h1>
          
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif">
            &quot;The interactive memory that powers our visionary blocks.&quot;
          </p>
        </div>

        {/* Policy Sections - Compact Tactical Cards */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white p-8 md:p-10 rounded-2xl shadow-clay-premium relative overflow-hidden group transition-all duration-500 hover:shadow-clay-hover border border-white/60"
            >
              <div className="absolute inset-0 shadow-clay-inset pointer-events-none rounded-2xl" />
              <h2 className="text-xl md:text-2xl font-bold text-slate-950 mb-4 flex items-center gap-4 tracking-tight">
                <span className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-[10px] font-bold text-primary shadow-clay-inset">
                  {index + 1}
                </span>
                {section.title}
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base font-medium font-serif italic text-pretty">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center text-slate-400 text-[10px] font-bold uppercase tracking-widest">
          Architecturally updated: March 26, 2026
        </div>
      </div>
    </main>
  );
}
