"use client";

/**
 * Wraps the page in Lenis smooth scrolling
 */




// ---------------------------------
// Imports
// ---------------------------------

import React from "react";
import { ReactLenis } from "@/lib/lenis";




// ---------------------------------
// SmoothScroll
// ---------------------------------

/**
 * Eased page scrolling (2 second glide)
 * - Elements marked data-lenis-prevent (like the About photo rail) keep normal scrolling
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ duration: 2 }}>
      {children}
    </ReactLenis>
  );
}