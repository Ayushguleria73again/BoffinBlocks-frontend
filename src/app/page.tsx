// Removed "use client" to make this a Server Component
import { Hero } from "@/components/sections/HeroSection";
// Navbar is provided by the RootLayout
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { FeaturesSectionWithHoverEffects } from "@/components/sections/FeaturesSection";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { BentoGridSection } from "@/components/sections/BentoGridSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WallOfLove } from "@/components/sections/WallOfLove";
import { Connect } from "@/components/sections/ConnectSection";
import { VelocityScroll } from "@/components/ui/scroll-based-velocity";
import { FAQ } from "@/components/sections/FAQSection";

import { 
  fetchServices, 
  fetchTestimonials, 
  fetchFAQs 
} from "@/lib/sanity-data";

export default async function Home() {
  const [services, testimonials, faqs] = await Promise.all([
    fetchServices(),
    fetchTestimonials(),
    fetchFAQs()
  ]);

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20 relative flex flex-col items-center overflow-x-hidden pb-40">
      {/* Decorative Side Blurs */}
      <div 
        className="hidden md:block fixed top-0 left-0 bottom-0 w-20 md:w-40 lg:w-64 z-[90] pointer-events-none bg-white/40 backdrop-blur-xl" 
        style={{ maskImage: 'linear-gradient(to right, black, transparent)', WebkitMaskImage: 'linear-gradient(to right, black, transparent)' }}
      />
      <div 
        className="hidden md:block fixed top-0 right-0 bottom-0 w-20 md:w-40 lg:w-64 z-[90] pointer-events-none bg-white/40 backdrop-blur-xl" 
        style={{ maskImage: 'linear-gradient(to left, black, transparent)', WebkitMaskImage: 'linear-gradient(to left, black, transparent)' }}
      />
      <div 
        className="hidden md:block fixed bottom-0 left-0 right-0 h-12 md:h-20 z-[90] pointer-events-none bg-white/40 backdrop-blur-md" 
        style={{ maskImage: 'linear-gradient(to top, black, transparent)', WebkitMaskImage: 'linear-gradient(to top, black, transparent)' }}
      />
      
      <Hero />
      
      <section className="w-full max-w-7xl px-4 pb-20 md:pb-40">
        <HeroVideoDialog
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
          thumbnailSrc="https://startup-template-sage.vercel.app/hero-light.png"
          thumbnailAlt="Hero Video Thumbnail"
          priority
        />
      </section>

      
      <section id="why-boffinblocks" className="w-full py-2 scroll-mt-24 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Tactile Core
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-center text-slate-950 tracking-tighter">
              The BoffinBlocks <span className="text-primary italic">Advantage</span>
            </h2>
            <p className="mt-4 text-black/50 text-center max-w-xl text-lg">
              We craft digital architectures from the ground up, block by interactive block.
            </p>
          </div>
          <BentoGridSection />
        </div>
      </section>

      <LogoMarquee />

      <section id="services" className="w-full py-32 scroll-mt-24 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Expertise
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-center text-slate-950 tracking-tighter">
              Services <span className="text-primary italic">Architecture</span>
            </h2>
            <p className="mt-4 text-black/50 text-center max-w-xl text-lg">
              Explore how BoffinBlocks helps you build beyond the traditional digital constraints.
            </p>
          </div>
          <FeaturesSectionWithHoverEffects services={services} />
        </div>
      </section>

      <section id="process" className="w-full pb-22 scroll-mt-24 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              The Blueprint
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-center text-slate-950 tracking-tighter">
              Our <span className="text-primary italic">Methodology</span>
            </h2>
            <p className="mt-4 text-black/50 text-center max-w-xl text-lg">
              Drafting the scalable blueprint of your digital future with precision.
            </p>
          </div>
          <ProcessSection />
        </div>
      </section>

      <VelocityScroll
        text="BOFFINBLOCKS — THINK OUTSIDE THE BOX —"
        default_velocity={3}
        gap={0}
        className="font-display text-center text-5xl font-bold tracking-[-0.02em] text-primary/20 md:text-9xl md:leading-[7.5rem]"
      />

      <section id="testimonials" className="w-full py-32 scroll-mt-24 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Wall of Love
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-center text-slate-950 tracking-tighter">
              Trusted by Build-First <span className="text-primary italic">Teams</span>
            </h2>
            <p className="mt-4 text-black/50 text-center max-w-xl text-lg">
              See how visionary architects and builders are scaling their digital physicalities with BoffinBlocks.
            </p>
          </div>
          
          <WallOfLove testimonials={testimonials} />
        </div>
      </section>

      <section id="faq" className="w-full py-12 scroll-mt-24 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Knowledge
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-center text-slate-950 tracking-tighter">
              Frequently Asked <span className="text-primary italic">Questions</span>
            </h2>
            <p className="mt-4 text-black/50 text-center max-w-xl text-lg">
              Visionary answers to technical blocks. Everything you need to scale.
            </p>
          </div>
          <FAQ faqs={faqs} />
        </div>
      </section>

      <div id="contact" className="scroll-mt-24">
        <Connect />
      </div>
    </main>
  );
}
