"use client";
import { VelocityScroll } from "@/components/ui/scroll-based-velocity";
import { cn } from "@/lib/utils";
import React from "react";

export function ScrollBasedVelocityDemo() {
  return (
    <div className="w-full relative py-20 bg-white">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div
          className={cn(
            "rounded-3xl w-full h-[300px] md:h-[400px]",
            "border border-slate-100",
            "bg-white shadow-sm flex items-center justify-center overflow-hidden"
          )}
        >
          <VelocityScroll
            text="AI NEXT LEVEL "
            default_velocity={3}
            className="font-display text-center text-5xl font-bold tracking-[-0.02em] text-black drop-shadow-sm md:text-8xl md:leading-[6rem]"
          />
        </div>
      </div>
    </div>
  );
}
