"use client";
import Link from "next/link";
import Image from "next/image";
import { IconBrandGithub, IconBrandTwitter, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import siteDefaults from "@/constants/site-defaults.json";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const github = siteDefaults.socials.github;
  const twitter = siteDefaults.socials.twitter;
  const linkedin = siteDefaults.socials.linkedin;
  const email = siteDefaults.contact.email;

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "/features" },
        { name: "Security", href: "/security" },
        { name: "API", href: "/api" },
        { name: "Updates", href: "/updates" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "/about" },
        { name: "Work", href: "/work" },
        { name: "Careers", href: "/careers" },
        { name: "Blog", href: "/blog" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy", href: "/privacy" },
        { name: "Terms", href: "/terms" },
        { name: "Cookie Policy", href: "/cookie-policy" },
      ],
    },
  ];

  return (
    <footer className="w-full pb-25 bg-white shadow-clay relative overflow-hidden">
      <div className="absolute inset-0 shadow-clay-inset pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-12 mb-20 w-full max-w-5xl">
          <div className="md:col-span-3 flex flex-col items-center">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center relative overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <Image 
                  src="/logo.svg" 
                  alt="BoffinBlocks" 
                  width={56} 
                  height={56} 
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-black">
                BoffinBlocks
              </span>
            </Link>
            <p className="text-black/60 max-w-xl mb-8">
              BoffinBlocks is a specialized service agency dedicated to crafting premium digital experiences through innovative software architecture and visionary design.
            </p>
            <div className="flex gap-4 mb-12">
              <Link href={github} target="_blank" className="text-black hover:text-brand-violet transition-colors">
                <IconBrandGithub size={20} />
              </Link>
              <Link href={twitter} target="_blank" className="text-black hover:text-brand-blue transition-colors">
                <IconBrandTwitter size={20} />
              </Link>
              <Link href={linkedin} target="_blank" className="text-black hover:text-brand-teal transition-colors">
                <IconBrandLinkedin size={20} />
              </Link>
              <Link href={`mailto:${email}`} className="text-black hover:text-brand-rose transition-colors">
                <IconMail size={20} />
              </Link>
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="flex flex-col items-center text-center">
              <h4 className="text-sm font-bold text-slate-950 uppercase tracking-[0.2em] mb-8 italic">
                {group.title.slice(0, group.title.length - 2)}<span className="text-primary">{group.title.slice(-2)}</span>
              </h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-500 hover:text-primary transition-all duration-300 font-medium text-base"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center pt-8 border-t border-slate-100 gap-4 w-full">
          <p className="text-black/40 text-sm">
            © {currentYear} BoffinBlocks. All rights reserved. Built for the visionaries.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-black/40 hover:text-black text-sm">
              Status
            </Link>
            <Link href="#" className="text-black/40 hover:text-black text-sm">
              Sitemap
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
