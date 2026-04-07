import { fetchBlogPost, fetchBlogPostSlugs } from "@/lib/sanity-data";
import { SanityImage } from "@/types";
import { urlFor } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export async function generateStaticParams() {
  const posts = await fetchBlogPostSlugs();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);

  if (!post) {
    return {
      title: "Post Not Found | BoffinBlocks",
    };
  }

  return {
    title: `${post.title} | BoffinBlog`,
    description: post.excerpt || `Deep-dive into ${post.title} architecture.`,
    openGraph: {
      title: post.title,
      description: post.excerpt || `Deep-dive into ${post.title} architecture.`,
      images: post.image ? [urlFor(post.image).url()] : [],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post not found</h1>
          <Link href="/blog" className="text-brand-violet font-bold">Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20 relative flex flex-col items-center overflow-x-hidden pb-40">
      
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-[600px] -z-10 bg-slate-50/50 overflow-hidden">
         <div className="absolute top-1/4 -right-20 w-[30rem] h-[30rem] bg-primary/5 rounded-full blur-[120px] animate-pulse pointer-events-none" />
         <div className="absolute bottom-1/4 -left-20 w-[30rem] h-[30rem] bg-brand-blue/5 rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />
      </div>

      <article className="container mx-auto max-w-4xl pt-32 px-4 relative z-10">
        <Link href="/blog" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-50 border border-slate-100 text-xs font-bold text-slate-400 hover:text-primary mb-16 transition-all shadow-sm hover:translate-x-[-4px] shadow-clay-inset group">
          <svg className="w-4 h-4 transition-transform group-hover:translate-x-[-2px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Architecture
        </Link>

        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-8 shadow-sm">
            {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
          <h1 className="text-4xl md:text-7xl font-bold mb-10 tracking-tighter text-slate-950 leading-[1.1]">
            <span className="text-primary italic">{post.title.split(' ')[0]}</span> {post.title.split(' ').slice(1).join(' ')}
          </h1>
          
          {post.image && (
            <div className="relative h-[350px] md:h-[550px] w-full rounded-[3.5rem] overflow-hidden shadow-clay-premium mb-16 group">
              <div className="absolute inset-0 shadow-clay-inset pointer-events-none z-10" />
              <Image 
                src={urlFor(post.image).url()} 
                alt={post.title}
                fill
                preload={true}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1200px) 100vw, 800px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          )}
        </header>

        <div className="prose prose-slate prose-xl max-w-none prose-headings:text-slate-950 prose-headings:font-bold prose-headings:tracking-tighter prose-p:text-slate-600 prose-p:leading-relaxed prose-p:font-medium prose-p:italic prose-p:mb-10 prose-strong:text-slate-950 prose-a:text-primary prose-a:font-bold prose-img:rounded-[3rem] prose-img:shadow-clay-premium prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-slate-50 prose-blockquote:p-12 prose-blockquote:rounded-[3rem] prose-blockquote:shadow-clay-inset prose-blockquote:italic prose-blockquote:font-medium prose-blockquote:text-slate-900 prose-blockquote:relative prose-blockquote:my-16">
          <PortableText 
            value={post.body} 
            components={{
              block: {
                h2: ({ children }) => (
                  <h2 className="text-3xl md:text-5xl font-bold mt-20 mb-10 tracking-tighter text-slate-950 leading-tight">
                    <span className="text-primary italic">{String(children).split(' ')[0]}</span> {String(children).split(' ').slice(1).join(' ')}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-2xl md:text-4xl font-bold mt-16 mb-8 tracking-tighter text-slate-950 italic">
                    {children}
                  </h3>
                ),
              },
              types: {
                image: ({ value }: { value: SanityImage }) => (
                  <div className="relative h-[500px] w-full my-20 rounded-[3.5rem] overflow-hidden shadow-clay-premium group">
                    <div className="absolute inset-0 shadow-clay-inset pointer-events-none z-10" />
                    <Image
                      src={urlFor(value).url()}
                      alt="Architecture Detail"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ),
                code: ({ value }: { value: { code: string } }) => (
                  <div className="relative my-16 group">
                    <div className="absolute inset-0 bg-primary/5 rounded-[3rem] blur-3xl group-hover:bg-primary/10 transition-colors" />
                    <pre className="bg-slate-950 text-slate-100 p-12 rounded-[3rem] shadow-clay-inset overflow-x-auto relative z-10 font-mono text-base leading-relaxed border border-white/5">
                      <code>{value.code}</code>
                    </pre>
                  </div>
                ),
              },
            }}
          />
        </div>
      </article>

      {/* Footer CTA */}
      <div className="container mx-auto max-w-4xl mt-40">
         <div className="p-16 rounded-[4rem] bg-slate-50 border border-slate-100 shadow-clay-inset text-center">
            <h2 className="text-3xl font-bold text-slate-950 mb-6 tracking-tighter italic">Liked this deep-dive?</h2>
            <p className="text-slate-600 text-lg mb-10 font-medium italic">Share your thoughts with the architects on LinkedIn or Twitter.</p>
            <div className="flex justify-center gap-4">
               <a href="/contact" className="px-10 py-4 bg-primary text-white rounded-full font-bold shadow-clay-primary-inset hover:scale-105 transition-all">
                  Partner with Us
               </a>
            </div>
         </div>
      </div>
    </main>
  );
}
