import { artistData } from "@/data/artist";
import { eventsData } from "@/data/events";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Timeline, TimelineItem } from "@/components/shared/Timeline";

export const metadata = {
  title: `Events | ${artistData.name}`,
  description: "Upcoming and past live events, exhibitions, and appearances.",
};

export default function EventsPage() {
  const upcomingEvents = eventsData.filter(e => e.type.toLowerCase() === "upcoming").map(e => ({
    id: e.id,
    year: e.date,
    title: e.title,
    subtitle: e.location,
    description: e.description
  }));

  const pastEvents = eventsData.filter(e => e.type.toLowerCase() === "past").map(e => ({
    id: e.id,
    year: e.date,
    title: e.title,
    subtitle: e.location,
    description: e.description
  }));

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal>
          <div className="mb-16 border-b border-white/10 pb-8 text-center">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
              Chronology
            </h1>
            <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-lg">
              Live events, gallery exhibitions, and public appearances across the globe.
            </p>
          </div>
        </ScrollReveal>

        {upcomingEvents.length > 0 && (
          <div className="mb-24 relative">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 blur-[100px] rounded-full pointer-events-none" />
             <ScrollReveal>
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 flex items-center gap-4">
                <span className="w-8 h-[2px] bg-yellow-500 block" /> Upcoming
              </h2>
            </ScrollReveal>
            <Timeline items={upcomingEvents} />
          </div>
        )}

        {pastEvents.length > 0 && (
          <div className="relative">
            <ScrollReveal>
              <h2 className="text-3xl font-bold uppercase tracking-tight mb-12 flex items-center gap-4 text-neutral-500">
                <span className="w-8 h-[2px] bg-neutral-700 block" /> Archive
              </h2>
            </ScrollReveal>
            <Timeline items={pastEvents} />
          </div>
        )}
      </div>
    </div>
  );
}
