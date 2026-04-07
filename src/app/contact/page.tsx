import { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact | Direct Architect Access",
  description: "Start the conversation with BoffinBlocks. Direct access to lead architects for your visionary digital projects. No account managers, just builders.",
  openGraph: {
    title: "Contact BoffinBlocks | Architect Your Vision",
    description: "Speak directly to the builders. Let's architect your digital legacy.",
  }
};

export default function ContactPage() {
  return <ContactClient />;
}
