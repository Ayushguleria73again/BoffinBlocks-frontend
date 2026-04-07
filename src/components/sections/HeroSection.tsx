"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall} from "lucide-react";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["BoffinBlocks", "Creative Strategy", "Innovative Code", "Reliable Growth", "Visionary Design"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      {/* Background Mesh Glows - Sync with Logo Colors */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-brand-teal/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-brand-violet/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-teal/5 rounded-full blur-[150px] -z-10" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex gap-8 py-15 lg:py-25 items-center justify-center flex-col">
          <div className="flex gap-4 flex-col">
            <h1 className="text-5xl md:text-7xl max-w-2xl tracking-tighter text-center font-regular">
              Think outside the box with
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1 text-primary">
                &nbsp;
                <div className="absolute inset-x-0 bottom-2 top-2 rounded-2xl bg-white pointer-events-none -z-10" />
                <div className="absolute inset-x-0 bottom-2 top-2 rounded-2xl pointer-events-none -z-10" />
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className={cn(
                      "absolute font-extrabold inset-x-0 text-center",
                      index === 0 && "text-brand-violet",
                      index === 1 && "text-brand-teal",
                      index === 2 && "text-brand-violet",
                      index === 3 && "text-brand-teal",
                      index === 4 && "text-brand-violet"
                    )}
                    initial={{ opacity: 0, y: -100 }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed tracking-tight text-black/60 max-w-2xl text-center">
              BoffinBlocks delivers premium digital solutions that transcend conventional boundaries. 
              We craft the architecture of your success with precision and creativity.
            </p>
          </div>
          <div className="flex flex-row gap-3 w-full sm:w-auto">
            <Button size="lg" variant="clayOutline" className="w-full sm:w-auto gap-4 rounded-2xl h-12">
              Jump on a call <PhoneCall className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="clay" className="w-full sm:w-auto gap-4 rounded-2xl h-12">
              Sign up here <MoveRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
