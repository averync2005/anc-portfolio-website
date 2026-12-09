"use client";

/**
 * Entrance animations used in the hero and section titles
 */




// ---------------------------------
// Imports
// ---------------------------------

import { ReactNode, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";




// ---------------------------------
// BlurIn
// ---------------------------------

type BlurInProps = {
  children: ReactNode;
  className?: string;
  delay?: number;  // Seconds before starting
  duration?: number;  // Seconds
};

/**
 * Fades in from a 10 px blur as soon as it mounts
 */
export function BlurIn({ children, className, delay = 0, duration = 1 }: BlurInProps) {
  return (
    <motion.div
      initial={{ filter: "blur(10px)", opacity: 0 }}
      animate={{ filter: "blur(0px)", opacity: 1 }}
      transition={{ duration, delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}




// ---------------------------------
// BoxReveal
// ---------------------------------

type BoxRevealProps = {
  children: JSX.Element;
  width?: "fit-content" | "100%";
  delay?: number;  // Seconds before starting
  duration?: number;  // Seconds
};

/**
 * Slides up 75 px and fades in the first time it scrolls into view
 */
export function BoxReveal({ children, width = "fit-content", delay, duration = 0.5 }: BoxRevealProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true });

  let target = { opacity: 0, y: 75 };  // Hidden until in view
  if (isInView) {
    target = { opacity: 1, y: 0 };
  }

  return (
    <div ref={containerRef} style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div initial={{ opacity: 0, y: 75 }} animate={target} transition={{ duration, delay }}>
        {children}
      </motion.div>
    </div>
  );
}