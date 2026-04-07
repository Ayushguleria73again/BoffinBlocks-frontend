import { Metadata } from "next";
import { SecurityClient } from "@/components/security/SecurityClient";

export const metadata: Metadata = {
  title: "Security | Fortress Engineering",
  description: "BoffinBlocks architectures are secure by design. From hardware-level isolation to zero-trust engineering, we protect your visionary ideas.",
  openGraph: {
    title: "BoffinBlocks Security | High-Fidelity Protection",
    description: "Fortress engineering for visionary leaders. Secure by design.",
  }
};

export default function SecurityPage() {
  return <SecurityClient />;
}
