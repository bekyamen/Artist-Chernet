"use client";

import { HoverEffect } from "@/components/animations/HoverEffect";
import { Trophy } from "lucide-react";

interface AchievementCardProps {
  title: string;
  organization: string;
  year: string;
  description: string;
}

export function AchievementCard({ title, organization, year, description }: AchievementCardProps) {
  return (
    <HoverEffect className="w-full">
      <div className="glass p-8 rounded-2xl border border-white/5 relative overflow-hidden group w-full text-left h-full flex flex-col">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 group-hover:-translate-y-2 group-hover:translate-x-2 transition-all duration-500 pointer-events-none">
          <Trophy size={120} />
        </div>
        
        <span className="text-yellow-500 font-mono tracking-widest text-sm mb-4 inline-block">{year}</span>
        
        <h3 className="text-2xl font-bold tracking-tight text-white mb-2">{title}</h3>
        <h4 className="text-neutral-400 font-medium mb-6 uppercase tracking-wider text-sm">{organization}</h4>
        
        <p className="text-neutral-500 leading-relaxed mt-auto">
          {description}
        </p>
      </div>
    </HoverEffect>
  );
}
