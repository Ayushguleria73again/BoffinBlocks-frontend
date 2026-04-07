"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { IconRocket, IconShieldCheck, IconWorld, IconStack, IconHelp } from "@tabler/icons-react";
import { useSanity } from "@/context/SanityContext";
import { SanityFeature } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket: IconRocket,
  ShieldCheck: IconShieldCheck,
  World: IconWorld,
  Stack: IconStack,
};

const staticItems = [
  {
    title: "Visionary Strategy",
    description: "Thinking outside the block to build your future digital ecosystem.",
    iconName: "Rocket",
    color: "violet",
  },
  {
    title: "Global Reach",
    description: "Low-latency systems for a global audience.",
    iconName: "World",
    color: "teal",
  },
  {
    title: "Security Native",
    description: "Proactive protection in every block.",
    iconName: "ShieldCheck",
    color: "rose",
  },
  {
    title: "Modern Architecture",
    description: "High-performance structures that stand the test of time.",
    iconName: "Stack",
    color: "blue",
  },
];

export function BentoGridSection() {
  const { features } = useSanity();
  const displayItems = (features && features.length > 0) ? features : staticItems;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto gap-4 group/bento">
      {displayItems.map((item: SanityFeature, index: number) => {
        const IconComponent = iconMap[item.iconName] || IconHelp;
        return (
          <Feature 
            key={item.title} 
            {...item} 
            index={index} 
            icon={<IconComponent className={cn(
              "h-8 w-8",
              item.color === "violet" && "text-brand-violet",
              item.color === "teal" && "text-brand-teal",
              item.color === "rose" && "text-brand-rose",
              item.color === "blue" && "text-brand-blue"
            )} />} 
          />
        );
      })}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
  color,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
  color: string;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col py-10 relative group/feature rounded-[3rem] bg-white shadow-clay-premium transition-all duration-300 border border-white/60",
        "group-hover/bento:blur-[2px] group-hover/bento:opacity-50 hover:!blur-none hover:!opacity-100 hover:scale-[1.02] hover:shadow-clay-hover hover:translate-y-[-8px]",
        index < 4 && "border-none"
      )}
    >
      <div className={cn(
        "absolute inset-0 rounded-[3rem] shadow-clay-inset transition-all duration-300 pointer-events-none opacity-40",
        "group-hover/feature:shadow-none"
      )} />
      
      <div className={cn(
        "absolute inset-0 rounded-[3rem] opacity-0 group-hover/feature:opacity-100 transition-all duration-300 pointer-events-none",
        color === "violet" && "shadow-clay-violet-inset",
        color === "teal" && "shadow-clay-teal-inset",
        color === "rose" && "shadow-clay-rose-inset",
        color === "blue" && "shadow-clay-blue-inset",
        color === "amber" && "shadow-clay-amber-inset"
      )} />

      <div className="mb-4 relative z-10 px-10 transition-transform duration-300 group-hover/feature:scale-110">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className={cn(
          "absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-slate-200 transition-all duration-200 origin-center",
          color === "violet" && "group-hover/feature:bg-brand-violet",
          color === "teal" && "group-hover/feature:bg-brand-teal",
          color === "rose" && "group-hover/feature:bg-brand-rose",
          color === "blue" && "group-hover/feature:bg-brand-blue",
          color === "amber" && "group-hover/feature:bg-brand-amber"
        )} />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-black">
          {title}
        </span>
      </div>
      <p className="text-sm text-black/60 max-w-xs relative z-10 px-10 group-hover/feature:text-black transition-colors whitespace-pre-wrap">
        {description}
      </p>
    </div>
  );
};
