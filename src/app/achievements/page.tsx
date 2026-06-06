import { artistData } from "@/data/artist";
import { achievementsData } from "@/data/achievements";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AchievementCard } from "@/components/shared/AchievementCard";

export const metadata = {
  title: `Achievements | ${artistData.name}`,
  description: "Awards, accolades, and notable milestones.",
};

export default function AchievementsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-white/[0.02] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-yellow-500/[0.03] blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <ScrollReveal>
          <div className="mb-20 text-center">
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-6">
              Accolades
            </h1>
            <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
              Recognized globally for pushing the boundaries of digital art and cinematic visual storytelling.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievementsData.map((achievement, index) => (
            <ScrollReveal key={achievement.id} delay={index * 0.15}>
              <AchievementCard
                title={achievement.title}
                organization={achievement.organization}
                year={achievement.year}
                description={achievement.description}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
