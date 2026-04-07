import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | BoffinBlocks",
  description: "Learn how BoffinBlocks collects, uses, and protects your personal data.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content: "We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or communicate with us. This may include your name, email address, and company details.",
  },
  {
    title: "2. How We Use Information",
    content: "We use the information we collect to provide, maintain, and improve our services, to develop new ones, and to protect BoffinBlocks and our users.",
  },
  {
    title: "3. Information Sharing",
    content: "We do not share your personal information with companies, organizations, or individuals outside of BoffinBlocks except in the following cases: with your consent, for external processing, or for legal reasons.",
  },
  {
    title: "4. Data Security",
    content: "We work hard to protect BoffinBlocks and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold.",
  },
  {
    title: "5. Your Rights",
    content: "You have the right to access, update, or delete your personal information at any time. If you have any questions about your data, please contact us.",
  },
];

export default function PrivacyPage() {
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
            Security & Trust
          </div>
          
          <h1 className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none">
            Privacy <span className="text-primary italic">Policy</span>
          </h1>
          
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif">
            &quot;Your privacy is the bedrock of our digital architecture.&quot;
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
