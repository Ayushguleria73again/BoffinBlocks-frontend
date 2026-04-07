import { Metadata } from "next";
import { CareersClient } from "@/components/careers/CareersClient";
import { fetchJobs } from "@/lib/sanity-data";

export const metadata: Metadata = {
  title: "Careers | Join the Visionary Architects",
  description: "BoffinBlocks is looking for digital architects and tactile UI engineers. Join us in building the structural blocks of the future.",
  openGraph: {
    title: "Careers @ BoffinBlocks | Build the Future",
    description: "Recruiting architects of the digital era. Join our mission.",
  }
};

export default async function CareersPage() {
  const jobs = await fetchJobs();
  return <CareersClient jobs={jobs} />;
}
