import { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About | Our Story and Philosophy",
  description: "Learn about the BoffinBlocks vision. We challenge the digital status quo by architecting unique, high-performance blocks for visionary leaders.",
  openGraph: {
    title: "About BoffinBlocks | Thinking Outside the Blocks",
    description: "Our story, mission, and architectural philosophy. Building the unique.",
  }
};

export default function AboutPage() {
  return <AboutClient />;
}
