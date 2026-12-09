"use client";

/**
 * Page section that fades and scales in as it scrolls into view, then back out as it leaves
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";




// ---------------------------------
// Types
// ---------------------------------

type SectionWrapperProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
};




// ---------------------------------
// SectionWrapper
// ---------------------------------

/**
 * <section> with a scroll-linked fade (fully visible for the middle 60% of its time on screen)
 */
export default function SectionWrapper({ id, className, children, ...otherProps }: SectionWrapperProps) {
  const containerRef = useRef<HTMLElement>(null);

  // Progress runs 0 to 1 from the section's top entering the screen to its bottom leaving
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <section id={id} ref={containerRef} className={cn("relative", className)} {...otherProps}>
      <motion.div style={{ opacity, scale }} className="w-full h-full">
        {children}
      </motion.div>
    </section>
  );
}