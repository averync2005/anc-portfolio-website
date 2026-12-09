"use client";

/**
 * Multi-line text box with a glow that follows the cursor around its border (contact form)
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import { useMotionTemplate, useMotionValue, motion } from "framer-motion";
import { cn } from "@/lib/utils";




// ---------------------------------
// Constants
// ---------------------------------

const GLOW_RADIUS = 100;  // Pixels (bigger = wider glow)

const TEXTAREA_CLASSES = [
  "flex min-h-20 h-28 w-full border-none bg-gray-50 dark:bg-zinc-800 text-black dark:text-white shadow-input rounded-md px-3 py-2 text-sm",
  "placeholder:text-neutral-400 dark:placeholder-text-neutral-600",
  "focus-visible:outline-none focus-visible:ring-[2px] focus-visible:ring-brand dark:focus-visible:ring-brand",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "dark:shadow-[0px_0px_1px_1px_var(--neutral-700)]",
  "group-hover/input:shadow-none transition duration-400"
];




// ---------------------------------
// Textarea
// ---------------------------------

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...otherProps }, ref) {
    const [isHovered, setIsHovered] = React.useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    let glowSize = "0px";  // Glow hidden until hovered
    if (isHovered) {
      glowSize = `${GLOW_RADIUS}px`;
    }
    const glowBackground = useMotionTemplate`radial-gradient(${glowSize} circle at ${mouseX}px ${mouseY}px, var(--brand), transparent 80%)`;

    // Tracking the cursor relative to the box's top-left corner
    function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
      const bounds = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - bounds.left);
      mouseY.set(event.clientY - bounds.top);
    }

    return (
      <motion.div
        style={{ background: glowBackground }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="p-[2px] rounded-lg transition duration-300 group/input"
      >
        <textarea className={cn(TEXTAREA_CLASSES, className)} ref={ref} {...otherProps} />
      </motion.div>
    );
  }
);




// ---------------------------------
// Export
// ---------------------------------

export { Textarea };