"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "./ScrollReveal";

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
  subtitle?: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative border-l border-white/20 ml-4 md:ml-6 py-4">
      {items.map((item, index) => (
        <ScrollReveal key={item.id} delay={index * 0.1} direction="left">
          <div className="mb-12 relative pl-8 md:pl-12 group">
            <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-black border-2 border-yellow-500 group-hover:bg-yellow-500 transition-colors duration-300" />
            
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 mb-2">
              <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
              <span className="text-yellow-500 font-mono text-sm tracking-wider">{item.year}</span>
            </div>
            
            {item.subtitle && (
              <h4 className="text-neutral-400 font-medium mb-3 tracking-wide">{item.subtitle}</h4>
            )}
            
            <p className="text-neutral-500 leading-relaxed max-w-2xl">
              {item.description}
            </p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
