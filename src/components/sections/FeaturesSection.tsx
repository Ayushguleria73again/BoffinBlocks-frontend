"use client";
import React from "react";
import { cn } from "@/lib/utils";
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from "@tabler/icons-react";
import { useSanity } from "@/context/SanityContext";
import { SanityService } from "@/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Terminal2: IconTerminal2,
  EaseInOut: IconEaseInOut,
  RouteAltLeft: IconRouteAltLeft,
  Cloud: IconCloud,
  CurrencyDollar: IconCurrencyDollar,
  Help: IconHelp,
  AdjustmentsBolt: IconAdjustmentsBolt,
  Heart: IconHeart,
};

const staticFeatures = [
  {
    title: "Solutions Architecture",
    description: "Building robust, scalable architectures for modern digital ecosystems.",
    iconName: "Terminal2",
    color: "violet",
  },
  {
    title: "Full-Stack Mastery",
    description: "Tailored software development from front-end fluidity to back-end stability.",
    iconName: "EaseInOut",
    color: "teal",
  },
  {
    title: "Strategic Design",
    description: "UI/UX experiences that transcend conventional blocks and boundaries.",
    iconName: "RouteAltLeft",
    color: "rose",
  },
  {
    title: "Cloud Performance",
    description: "Optimizing your infrastructure for global scale and lightning speed.",
    iconName: "Cloud",
    color: "blue",
  },
  {
    title: "Value Engineering",
    description: "Maximized ROI through efficient code and strategic platform growth.",
    iconName: "CurrencyDollar",
    color: "amber",
  },
  {
    title: "Expert Support",
    description: "Dedicated advisory to help you think outside of the original blocks.",
    iconName: "Help",
    color: "violet",
  },
  {
    title: "Precise Execution",
    description: "Meticulous attention to detail in every block of code we write.",
    iconName: "AdjustmentsBolt",
    color: "teal",
  },
  {
    title: "Visionary Partnership",
    description: "We don't just build blocks; we build the future of your company.",
    iconName: "Heart",
    color: "rose",
  },
];

interface FeaturesSectionProps {
  services?: SanityService[];
}

export function FeaturesSectionWithHoverEffects({ services: initialServices }: FeaturesSectionProps) {
  const context = useSanity();
  // Prioritize props, then context, then static fallbacks
  const services = initialServices || context?.services;
  const displayFeatures = (services && services.length > 0) ? services : staticFeatures;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-10 max-w-7xl mx-auto gap-4 group/grid">
      {displayFeatures.map((feature: SanityService, index: number) => {
        const IconComponent = iconMap[feature.iconName] || IconHelp;
        return (
          <Feature 
            key={feature.title} 
            {...feature} 
            index={index} 
            icon={<IconComponent className={cn(
              "h-6 w-6",
              feature.color === "violet" && "text-brand-violet",
              feature.color === "teal" && "text-brand-teal",
              feature.color === "rose" && "text-brand-rose",
              feature.color === "blue" && "text-brand-blue",
              feature.color === "amber" && "text-brand-amber"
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
        "group-hover/grid:blur-[2px] group-hover/grid:opacity-50 hover:!blur-none hover:!opacity-100 hover:scale-[1.02] hover:shadow-clay-hover hover:translate-y-[-8px]",
        (index === 0 || index === 4) && "border-none",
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
