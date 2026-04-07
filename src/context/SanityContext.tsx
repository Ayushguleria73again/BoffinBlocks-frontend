"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { SanityData } from "@/types";

const DEFAULT_SANITY_DATA: SanityData = {
  services: [],
  features: [],
  projects: [],
  jobs: [],
  testimonials: [],
  faqs: []
};

const SanityContext = createContext<SanityData | undefined>(undefined);

export function SanityProvider({ 
  data, 
  children 
}: { 
  data: SanityData; 
  children: ReactNode 
}) {
  return (
    <SanityContext.Provider value={data}>
      {children}
    </SanityContext.Provider>
  );
}

export function useSanity() {
  const context = useContext(SanityContext);
  // Return empty defaults if no provider is found, instead of crashing
  return context || DEFAULT_SANITY_DATA;
}
