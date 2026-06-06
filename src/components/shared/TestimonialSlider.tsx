"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[400px] flex items-center justify-center overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);

            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className="absolute w-full px-12"
        >
          <div className="flex flex-col items-center text-center">
            <Quote className="text-white/20 w-16 h-16 mb-8" />
            <p className="text-2xl md:text-4xl font-medium tracking-tight leading-relaxed text-white mb-10">
              "{testimonials[currentIndex].quote}"
            </p>
            <div className="w-12 h-1 bg-gradient-to-r from-yellow-300 to-yellow-600 mb-6" />
            <h4 className="text-xl font-bold tracking-widest uppercase">{testimonials[currentIndex].author}</h4>
            <p className="text-neutral-500 uppercase tracking-widest text-sm mt-2">{testimonials[currentIndex].role}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <button
        className="absolute left-0 z-10 p-2 text-white/50 hover:text-white transition-colors"
        onClick={() => paginate(-1)}
      >
        <ChevronLeft size={32} />
      </button>
      <button
        className="absolute right-0 z-10 p-2 text-white/50 hover:text-white transition-colors"
        onClick={() => paginate(1)}
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
}
