import { Metadata } from "next";
import { FeaturesClient } from "@/components/features/FeaturesClient";

export const metadata: Metadata = {
  title: "Services | Architectural Features",
  description: "Discover the BoffinBlocks methodology. From atomic development to direct expert access, we architect digital solutions that scale.",
  openGraph: {
    title: "BoffinBlocks Services | Architectural Features",
    description: "How we work with you. Human-centric engineering and atomic development.",
  }
};

export default function FeaturesPage() {
  return <FeaturesClient />;
}
