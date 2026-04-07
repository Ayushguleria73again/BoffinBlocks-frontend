import React from "react";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "BoffinBlocks",
    "url": "https://boffinblocks.com",
    "logo": "https://boffinblocks.com/logo.png",
    "sameAs": [
      "https://twitter.com/boffinblocks",
      "https://linkedin.com/company/boffinblocks",
      "https://github.com/boffinblocks"
    ],
    "description": "Specialized service-based solutions in high-fidelity software development, architectural design, and digital strategy.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Global",
      "addressCountry": "US"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "BoffinBlocks",
    "url": "https://boffinblocks.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://boffinblocks.com/search?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
