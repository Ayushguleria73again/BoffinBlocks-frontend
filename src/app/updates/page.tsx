import { Metadata } from "next";
import { UpdatesClient } from "@/components/updates/UpdatesClient";

export const metadata: Metadata = {
  title: "Updates | Evolutionary Roadmap",
  description: "Follow the evolutionary journey of BoffinBlocks. From SSR hardening to the launch of our Claymorphic core, see how we build for the future.",
  openGraph: {
    title: "BoffinBlocks Updates | Continuous Evolution",
    description: "Phase-by-phase evolutionary roadmap of the BoffinBlocks digital architecture.",
  }
};

export default function UpdatesPage() {
  return <UpdatesClient />;
}
