import { client, urlFor } from "@/lib/sanity";
import Link from "next/link";
import Image from "next/image";
import { SanityPost } from "@/types";
import { IconArrowUpRight, IconBook } from "@tabler/icons-react";
import { Metadata } from "next";

import { fetchBlogPosts } from "@/lib/sanity-data";

export const metadata: Metadata = {
  title: "Blog | Architectural Insights",
  description: "Explore the BoffinBlocks blog for deep-dives into software architecture, visionary strategy, and building blocks of the digital era.",
  openGraph: {
    title: "BoffinBlocks Blog | Architectural Insights",
    description: "Deep-dives and visionary building blocks.",
  }
};

export default async function BlogPage() {
  const posts = await fetchBlogPosts();

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20 relative flex flex-col items-center overflow-x-hidden pb-40 pt-10 md:pt-30">
      {/* Background Hero Grid */}
      <div className="absolute inset-x-0 top-0 h-[1000px] bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none" />

      {/* Decorative Side Blurs */}
      <div 
        className="hidden md:block fixed top-0 left-0 bottom-0 w-20 md:w-40 lg:w-64 z-[90] pointer-events-none bg-white/40 backdrop-blur-xl" 
        style={{ maskImage: 'linear-gradient(to right, black, transparent)', WebkitMaskImage: 'linear-gradient(to right, black, transparent)' }}
      />
      <div 
        className="hidden md:block fixed top-0 right-0 bottom-0 w-20 md:w-40 lg:w-64 z-[90] pointer-events-none bg-white/40 backdrop-blur-xl" 
        style={{ maskImage: 'linear-gradient(to left, black, transparent)', WebkitMaskImage: 'linear-gradient(to left, black, transparent)' }}
      />
      
      {/* Background Mesh Glows */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto max-w-6xl relative z-10 px-4">
        {/* Centered Hero Header */}
        <div className="flex flex-col items-center mb-32 text-center">
          <div className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            The BoffinBlog
          </div>
          
          <h1 className="text-4xl md:text-7xl font-bold text-slate-950 mb-8 tracking-tighter leading-none">
            Architectural <span className="text-primary italic">Insights</span>
          </h1>
          
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto italic font-medium leading-relaxed font-serif">
            &quot;Architectural deep-dives, visionary strategy, and building blocks from the visionary&apos;s perspective.&quot;
          </p>
        </div>

        {/* Blog Grid - Refined High-Fidelity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: SanityPost, index: number) => (
            <Link 
              key={post.slug.current} 
              href={`/blog/${post.slug.current}`}
              className="group flex flex-col bg-white rounded-[2.5rem] shadow-clay-premium transition-all duration-500 hover:shadow-clay-hover relative overflow-hidden border border-white/60"
            >
              <div className="absolute inset-0 shadow-clay-inset pointer-events-none z-10 rounded-[2.5rem]" />
              
              {post.image && (
                <div className="relative h-56 w-full overflow-hidden rounded-t-[2.5rem]">
                  <Image 
                    src={urlFor(post.image).url()} 
                    alt={post.title}
                    fill
                    preload={index < 2}
                    loading={index < 2 ? "eager" : "lazy"}
                    fetchPriority={index < 2 ? "high" : "low"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              
              <div className="p-8 flex flex-col flex-grow relative z-20">
                <div className="flex items-center gap-2 text-[9px] font-bold text-primary uppercase tracking-[0.2em] mb-4">
                  <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                  {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
                
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-slate-950 group-hover:text-primary transition-colors tracking-tight leading-tight">
                  {post.title}
                </h2>
                
                <p className="text-slate-600 line-clamp-3 text-sm leading-relaxed font-medium mb-8 font-serif italic">
                  {Array.isArray(post.body) ? (post.body[0] as { children?: { text: string }[] })?.children?.[0]?.text : "Read more about this project..."}
                </p>
                
                <div className="mt-auto pt-6 border-t border-slate-100/50 flex items-center justify-between">
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-primary transition-colors">
                      Read Architecture
                   </span>
                   <IconArrowUpRight size={18} className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State - Minimal Hero UI */}
        {posts.length === 0 && (
          <div className="text-center py-24 bg-white rounded-[3rem] shadow-clay-premium border border-white/60 relative overflow-hidden">
             <div className="absolute inset-0 shadow-clay-inset pointer-events-none" />
             <div className="relative z-10">
                <div className="w-16 h-16 bg-slate-50 shadow-clay-inset rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary">
                   <IconBook size={28} />
                 </div>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">No architectural logs found</p>
             </div>
          </div>
        )}
      </div>
    </main>
  );
}
