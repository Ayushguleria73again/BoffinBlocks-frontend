import { Metadata } from "next";
import { WorkClient } from "@/components/work/WorkClient";
import { fetchProjects } from "@/lib/sanity-data";

export const metadata: Metadata = {
  title: "Work | Project Showcase",
  description: "Explore the architectural success stories of BoffinBlocks. High-fidelity software design and development projects for visionary teams.",
  openGraph: {
    title: "BoffinBlocks Work | Project Showcase",
    description: "Success stories in blocks. Architecting digital legacies.",
  }
};

export default async function WorkPage() {
  const projects = await fetchProjects();
  return <WorkClient projects={projects} />;
}
