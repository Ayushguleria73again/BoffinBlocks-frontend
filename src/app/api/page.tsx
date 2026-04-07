import { Metadata } from "next";
import { ApiClient } from "@/components/api/ApiClient";

export const metadata: Metadata = {
  title: "API | Seamless Integration",
  description: "Leverage the BoffinBlocks API for rapid integration, real-time synchronization, and scalable data gravity. Designed for developers, built for visionaries.",
  openGraph: {
    title: "BoffinBlocks API | Developer First Integration",
    description: "Empowering developers with rapid integration and atomic API blocks.",
  }
};

export default function APIPage() {
  return <ApiClient />;
}
