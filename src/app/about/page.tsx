import { artistData } from "@/data/artist";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import Image from "next/image";

export const metadata = {
  title: `About | ${artistData.name}`,
  description: artistData.biography.substring(0, 160),
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        <ScrollReveal>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-16 border-b border-white/10 pb-8">
            Biography
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 relative">
            <ScrollReveal direction="right">
              <div className="relative aspect-[3/4] w-full filter grayscale hover:grayscale-0 transition-all duration-700">
                <Image
                  src="/images/chernet.jpg"
                  alt={artistData.fullName}
                  fill
                  className="object-cover rounded-xl"
                  priority
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl" />
              </div>
            </ScrollReveal>
          </div>
          
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ScrollReveal delay={0.2} direction="left">
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-6 text-gradient-gold">
                {artistData.fullName}
              </h2>
              <h3 className="text-xl text-neutral-400 font-medium mb-10 tracking-wide">
                {artistData.title}
              </h3>
              
              <div className="space-y-6 text-lg text-neutral-300 leading-relaxed font-light">
                {artistData.biography.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              
              <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-16">
                <div className="flex flex-col">
                  <span className="text-4xl font-black mb-2">{artistData.stats.projects}</span>
                  <span className="text-sm text-neutral-500 uppercase tracking-widest">Films</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-4xl font-black mb-2">{artistData.stats.awards}</span>
                  <span className="text-sm text-neutral-500 uppercase tracking-widest">Awards</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-4xl font-black mb-2">{artistData.stats.yearsExperience}</span>
                  <span className="text-sm text-neutral-500 uppercase tracking-widest">Years Exp.</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-4xl font-black mb-2">{artistData.stats.followers}</span>
                  <span className="text-sm text-neutral-500 uppercase tracking-widest">Followers</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
