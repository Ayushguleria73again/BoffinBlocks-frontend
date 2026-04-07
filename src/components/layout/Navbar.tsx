"use client";

import * as React from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import siteDefaults from "@/constants/site-defaults.json";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { scrollY } = useScroll();
  const calComURL = siteDefaults.contact.calCom;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Work", href: "/work" },
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const scrollToTop = (e: React.MouseEvent) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header 
        className="fixed top-6 left-0 right-0 z-[100] flex justify-center pointer-events-none px-4 transition-all duration-300"
      >
        <motion.nav
          layout
          initial={false}
          animate={{
            width: isScrolled ? (isOpen ? "100%" : "100%") : "100%",
            maxWidth: "1200px",
            borderRadius: "1.5rem",
          }}
          transition={{ 
            type: "spring", 
            stiffness: 400, 
            damping: 30,
            mass: 1 
          }}
          className={cn(
            "bg-white/80 backdrop-blur-xl border border-white/20 shadow-clay-premium pointer-events-auto overflow-hidden relative",
            "px-0 py-0"
          )}
        >
          {/* Subtle Clay Inset Shadow */}
          <div className="absolute inset-0 rounded-inherit shadow-clay-inset pointer-events-none" />

          <div className={cn(
            "flex items-center justify-between px-6 py-4 transition-all duration-500 ease-in-out"
          )}>
            {/* Logo Brand */}
            <Link 
              href="/" 
              className="flex items-center gap-2 group shrink-0"
              onClick={scrollToTop}
            >
              <motion.div 
                layout
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 relative overflow-hidden group-hover:scale-105 transition-transform duration-300"
              >
                <Image 
                  src="/logo.svg" 
                  alt="BoffinBlocks" 
                  width={56} 
                  height={56} 
                  className="w-full h-full object-contain"
                  priority
                />
              </motion.div>
              
              <motion.span
                layout
                className={cn(
                  "font-bold tracking-tight text-black whitespace-nowrap text-xl"
                )}
              >
                BoffinBlocks
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-black/70 hover:text-black transition-colors whitespace-nowrap px-2 py-1"
                >
                  {link.name}
                </Link>
              ))}
              <Link href={calComURL} target="_blank">
                <Button
                  variant="clay"
                  className="rounded-2xl px-6 h-10"
                >
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden text-black p-2 hover:bg-black/5 rounded-full transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu Expansion */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-slate-100 bg-white"
              >
                <div className="py-8 px-6 space-y-4">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        className="block text-2xl font-bold text-black"
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </motion.header>
    </>
  );
}
