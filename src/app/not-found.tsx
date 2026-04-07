import Link from "next/link";
import { IconHome, IconMessageDots, IconFileUnknown } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-white text-slate-900 font-sans selection:bg-brand-violet/20 relative flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-brand-violet/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[30rem] h-[30rem] bg-brand-rose/5 rounded-full blur-[100px] animate-pulse pointer-events-none" />
      
      <div className="relative z-10 text-center max-w-2xl px-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-widest mb-8">
          <IconFileUnknown size={14} className="text-brand-rose" />
          Error 404 | Vision Lost
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold text-black mb-6 tracking-tighter">
          Block Not Found
        </h1>
        
        <p className="text-black/60 text-xl md:text-2xl mb-12 italic font-medium leading-relaxed">
          &quot;The architecture you are looking for has either evolved beyond this path or never existed in this dimension.&quot;
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button asChild size="lg" className="rounded-full bg-black text-white hover:scale-105 transition-all shadow-2xl px-8 h-14 text-lg">
            <Link href="/">
              <IconHome size={20} className="mr-2" />
              Back to Home
            </Link>
          </Button>
          
          <Button asChild variant="outline" size="lg" className="rounded-full bg-white text-black border-slate-200 hover:bg-slate-50 hover:scale-105 transition-all shadow-clay px-8 h-14 text-lg">
            <Link href="/contact" className="group">
              <IconMessageDots size={20} className="mr-2 text-brand-violet" />
              Talk to an Architect
            </Link>
          </Button>
        </div>
      </div>

      {/* Decorative Floating Icon */}
      <div className="absolute bottom-10 right-10 opacity-10 rotate-12 animate-bounce">
        <IconFileUnknown size={120} className="text-brand-violet" />
      </div>
    </main>
  );
}
