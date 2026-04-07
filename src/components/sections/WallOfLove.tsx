"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useSanity } from "@/context/SanityContext";
import useEmblaCarousel from 'embla-carousel-react';

interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

const staticTestimonials = [
  {
    quote: "The attention to detail and innovative features have completely transformed our workflow. This is exactly what we've been looking for.",
    name: "Sarah Chen",
    designation: "Product Manager at TechFlow",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&auto=format&fit=crop",
  },
  {
     quote: "BoffinBlocks didn't just build a site; they built an experience. The interaction design is next-level.",
     name: "David Miller",
     designation: "Creative Director",
     src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&auto=format&fit=crop",
  },
  {
    quote: "Implementation was seamless and the results exceeded our expectations. The platform's flexibility is remarkable.",
    name: "Michael Rodriguez",
    designation: "CTO at InnovateSphere",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&auto=format&fit=crop",
  },
  {
    quote: "This solution has significantly improved our team's productivity. The intuitive interface makes complex tasks simple.",
    name: "Emily Watson",
    designation: "Operations Director at CloudScale",
    src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?w=400&h=400&auto=format&fit=crop",
  },
  {
    quote: "The claymorphic design language they used for our app has received so much praise. Truly visionary.",
    name: "Alex Rivera",
    designation: "Founder at Aura",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&auto=format&fit=crop",
  },
  {
    quote: "Working with BoffinBlocks felt like working with a high-end architectural firm for the digital world.",
    name: "Jessica Wu",
    designation: "Design Lead",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&auto=format&fit=crop",
  },
];



interface WallOfLoveProps {
  testimonials?: Testimonial[];
}

export function WallOfLove({ testimonials: initialTestimonials }: WallOfLoveProps) {
  const context = useSanity();
  const [mounted, setMounted] = React.useState(false);
  const cmsTestimonials = initialTestimonials || context?.testimonials;
  const testimonials = (cmsTestimonials && cmsTestimonials.length > 0) ? cmsTestimonials : staticTestimonials;
  const [emblaRef] = useEmblaCarousel({ 
    align: 'center', 
    containScroll: 'trimSnaps',
    dragFree: true
  });

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-[400px]" />;

  return (
    <div className="w-full">
      {/* Mobile Carousel (Embla) */}
      <div className="md:hidden overflow-hidden -mx-4 px-4" ref={emblaRef}>
        <div className="flex gap-6 pb-12 items-stretch">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={`mobile-${idx}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="flex-none w-[85vw] flex flex-col"
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Desktop Grid */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, idx) => (
          <motion.div
            key={`desktop-${idx}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="flex h-full"
          >
            <TestimonialCard testimonial={testimonial} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white rounded-[3rem] p-10 shadow-clay-premium relative overflow-hidden group hover:scale-[1.02] transition-all duration-500 border border-white/60 flex flex-col justify-between w-full h-full">
      <div className="absolute inset-0 rounded-[3rem] shadow-clay-inset pointer-events-none opacity-40" />
      
      {/* Quote Mark Decoration */}
      <div className="absolute top-6 right-8 text-brand-violet/10 text-7xl font-serif select-none pointer-events-none transition-transform duration-700 group-hover:scale-110">
        &ldquo;
      </div>

      <p className="text-black/60 text-lg leading-relaxed mb-10 relative z-10 italic font-medium">
        {testimonial.quote}
      </p>

      <div className="flex items-center gap-4 relative z-10 pt-6 border-t border-slate-50">
        <div className="relative h-14 w-14 rounded-2xl overflow-hidden shadow-clay-inset border-2 border-white">
          <Image
            src={testimonial.src}
            alt={testimonial.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div>
          <h4 className="font-bold text-black text-base tracking-tight">{testimonial.name}</h4>
          <p className="text-black/30 text-xs font-semibold uppercase tracking-[0.05em]">{testimonial.designation}</p>
        </div>
      </div>
    </div>
  );
}
