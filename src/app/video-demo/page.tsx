import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"

export default function VideoDemo() {
  return (
    <main className="min-h-screen bg-white text-foreground p-8 md:p-20 flex flex-col gap-20">
      <section className="flex flex-col gap-8">
        <h2 className="text-3xl font-bold tracking-tight text-center">Default Center Animation</h2>
        <div className="relative max-w-4xl mx-auto w-full">
          <HeroVideoDialog
            animationStyle="from-center"
            videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
            thumbnailSrc="https://startup-template-sage.vercel.app/hero-light.png"
            thumbnailAlt="Hero Video Light"
          />
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <h2 className="text-3xl font-bold tracking-tight text-center">Top In Bottom Out Animation</h2>
        <div className="relative max-w-4xl mx-auto w-full">
          <HeroVideoDialog
            animationStyle="top-in-bottom-out"
            videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
            thumbnailSrc="https://startup-template-sage.vercel.app/hero-dark.png"
            thumbnailAlt="Hero Video Dark"
          />
        </div>
      </section>
    </main>
  );
}
