"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LightboxModal } from "./LightboxModal";

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  year: string;
}

interface MasonryGalleryProps {
  items: PortfolioItem[];
}

export function MasonryGallery({ items }: MasonryGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  return (
    <>
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
      >
        <AnimatePresence>
          {items.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              key={item.id}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${
                index % 4 === 0 || index % 4 === 3 ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1"
              }`}
              onClick={() => setSelectedItem(item)}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-sm font-semibold text-yellow-500 uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <LightboxModal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        image={selectedItem?.image || ""}
        title={selectedItem?.title || ""}
        description={selectedItem?.description || ""}
      />
    </>
  );
}
