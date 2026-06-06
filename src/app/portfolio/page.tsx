import { artistData } from "@/data/artist";
import { portfolioData, portfolioCategories } from "@/data/portfolio";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { MasonryGallery } from "@/components/shared/MasonryGallery";

export const metadata = {
  title: `Portfolio | ${artistData.name}`,
  description: "A comprehensive collection of cinematic and digital art projects.",
};

export default function PortfolioPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8 gap-8">
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter">
              Portfolio
            </h1>
            {/* simple static tags representation */}
            <div className="flex flex-wrap gap-3">
              {portfolioCategories.map((cat, idx) => (
                <span 
                  key={idx}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border rounded-full ${
                    idx === 0 
                      ? "bg-white text-black border-white" 
                      : "border-white/20 text-neutral-400 hover:border-white transition-colors"
                  }`}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <MasonryGallery items={portfolioData} />
        </ScrollReveal>
      </div>
    </div>
  );
}
