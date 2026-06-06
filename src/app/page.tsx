import { artistData } from "@/data/artist";
import { portfolioData } from "@/data/portfolio";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const featuredWorks = portfolioData.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Video/Image Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
          <Image 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2864&auto=format&fit=crop" 
            alt="Hero Background" 
            fill
            className="object-cover object-center opacity-70"
            priority
          />
        </div>

        <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center mt-20">
          <ScrollReveal delay={0.2}>
            <span className="text-sm md:text-base font-bold tracking-[0.3em] uppercase text-neutral-400 mb-6 block">
              {artistData.title}
            </span>
          </ScrollReveal>
          
          <ScrollReveal delay={0.4}>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase mb-6 leading-none">
              {artistData.name}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.6}>
            <p className="text-lg md:text-2xl text-neutral-300 max-w-2xl mx-auto mb-12 font-light">
              {artistData.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.8} className="flex flex-col sm:flex-row gap-6">
            <Link 
              href="/portfolio" 
              className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-neutral-200 transition-colors flex items-center justify-center gap-3"
            >
              Explore Portfolio <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <span className="text-xs uppercase tracking-widest block font-medium">Scroll</span>
          <div className="w-[1px] h-12 bg-white" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-white/[0.03] blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 max-w-5xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-5xl font-light leading-tight text-center">
              "{artistData.biography}"
            </h2>
            <div className="mt-16 flex justify-center">
              <Link href="/about" className="text-sm uppercase tracking-widest font-bold pb-2 border-b border-white/30 hover:border-white transition-colors">
                Read Full Biography
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="py-24 bg-neutral-950">
        <div className="container mx-auto px-6 max-w-7xl">
          <ScrollReveal className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">Selected Works</h2>
              <p className="text-neutral-500 mt-4 max-w-md">A curated collection of recent cinematic and digital art projects.</p>
            </div>
            <Link href="/portfolio" className="hidden md:flex items-center gap-2 text-sm uppercase tracking-widest font-bold hover:text-neutral-300 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWorks.map((work, index) => (
              <ScrollReveal key={work.id} delay={index * 0.2}>
                <Link href="/portfolio" className="group block relative aspect-[4/5] overflow-hidden bg-neutral-900">
                  <Image 
                    src={work.image} 
                    alt={work.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-xs uppercase tracking-widest text-neutral-400 mb-2 block">{work.category} / {work.year}</span>
                    <h3 className="text-2xl font-bold uppercase tracking-tight">{work.title}</h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action Section */}
      <section className="py-32 relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-neutral-900">
           <Image 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2940&auto=format&fit=crop" 
            alt="CTA Background" 
            fill
            className="object-cover object-center opacity-30 grayscale"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <ScrollReveal>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-8">Ready to Collaborate?</h2>
            <p className="text-xl text-neutral-300 max-w-2xl mx-auto mb-12">
              Available for brand partnerships, creative direction, and cinematic visual projects worldwide.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex px-12 py-5 bg-white text-black font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors"
            >
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
