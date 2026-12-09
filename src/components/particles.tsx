"use client";

/**
 * Drifting particle background on a canvas
 * - Particles fade in, drift slowly, and fade out near the edges
 * - Each particle leans toward the cursor by a random amount (magnetism)
 * - White dots in dark mode, dark slate dots in light mode
 */




// ---------------------------------
// Imports
// ---------------------------------

import React, { useRef, useEffect } from "react";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { cn } from "@/lib/utils";




// ---------------------------------
// Types
// ---------------------------------

type Particle = {
  x: number;
  y: number;
  translateX: number;  // Current pull toward the cursor
  translateY: number;
  size: number;
  alpha: number;
  targetAlpha: number;  // Opacity it fades up to
  dx: number;  // Drift per frame
  dy: number;
  magnetism: number;  // How strongly it follows the cursor
};

type ParticlesProps = {
  className?: string;
  quantity?: number;
  staticity?: number;  // Higher = weaker cursor pull
  ease?: number;  // Higher = slower to catch up with the cursor
};




// ---------------------------------
// Constants
// ---------------------------------

const EDGE_FADE_PIXELS = 20;  // Particles fade out within this distance of an edge
const FADE_IN_STEP = 0.02;  // Opacity gained per frame while fading in




// ---------------------------------
// remapValue
// ---------------------------------

/**
 * Maps a value from one range to another, floored at 0
 */
function remapValue(value: number, fromStart: number, fromEnd: number, toStart: number, toEnd: number): number {
  const remapped = ((value - fromStart) * (toEnd - toStart)) / (fromEnd - fromStart) + toStart;
  return Math.max(remapped, 0);
}




// ---------------------------------
// createParticle
// ---------------------------------

/**
 * New invisible particle at a random spot (fades in over the next frames)
 */
function createParticle(canvasWidth: number, canvasHeight: number): Particle {
  return {
    x: Math.floor(Math.random() * canvasWidth),
    y: Math.floor(Math.random() * canvasHeight),
    translateX: 0,
    translateY: 0,
    size: Math.floor(Math.random() * 2) + 0.1,  // 0.1 or 1.1 px radius
    alpha: 0,
    targetAlpha: parseFloat((Math.random() * 0.6 + 0.1).toFixed(1)),  // 0.1 to 0.7
    dx: (Math.random() - 0.5) * 0.2,
    dy: (Math.random() - 0.5) * 0.2,
    magnetism: 0.1 + Math.random() * 4
  };
}




// ---------------------------------
// Particles
// ---------------------------------

/**
 * Canvas that fills its container and animates every frame
 */
export default function Particles({ className = "", quantity = 30, staticity = 50, ease = 50 }: ParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });  // Cursor position relative to the canvas center
  const canvasSizeRef = useRef({ width: 0, height: 0 });
  const mousePosition = useMousePosition();

  // Setting up the canvas and starting the animation loop
  useEffect(() => {
    let pixelRatio = 1;
    if (typeof window !== "undefined") {
      pixelRatio = window.devicePixelRatio;  // Sharper dots on high-DPI screens
    }
    if (canvasRef.current) {
      contextRef.current = canvasRef.current.getContext("2d");
    }

    function clearCanvas() {
      contextRef.current?.clearRect(0, 0, canvasSizeRef.current.width, canvasSizeRef.current.height);
    }

    function drawParticle(particle: Particle) {
      const context = contextRef.current;
      if (!context) {
        return;
      }

      let fillColor = `rgba(15, 23, 42, ${particle.alpha})`;  // Slate in light mode
      if (document.documentElement.classList.contains("dark")) {
        fillColor = `rgba(255, 255, 255, ${particle.alpha})`;
      }

      context.translate(particle.translateX, particle.translateY);
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, 2 * Math.PI);
      context.fillStyle = fillColor;
      context.fill();
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);  // Undoing the translate
    }

    function addParticle() {
      const particle = createParticle(canvasSizeRef.current.width, canvasSizeRef.current.height);
      particlesRef.current.push(particle);
      drawParticle(particle);
    }

    // Matching the canvas to its container and refilling it with particles
    function resetCanvas() {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      const context = contextRef.current;
      if (!container || !canvas || !context) {
        return;
      }

      particlesRef.current.length = 0;
      canvasSizeRef.current.width = container.offsetWidth;
      canvasSizeRef.current.height = container.offsetHeight;
      canvas.width = canvasSizeRef.current.width * pixelRatio;
      canvas.height = canvasSizeRef.current.height * pixelRatio;
      canvas.style.width = `${canvasSizeRef.current.width}px`;
      canvas.style.height = `${canvasSizeRef.current.height}px`;
      context.scale(pixelRatio, pixelRatio);

      clearCanvas();
      for (let particleIndex = 0; particleIndex < quantity; particleIndex++) {
        addParticle();
      }
    }

    // Moving, fading, and redrawing every particle (replacing any that drift off screen)
    function animate() {
      clearCanvas();
      const { width, height } = canvasSizeRef.current;

      for (let particleIndex = particlesRef.current.length - 1; particleIndex >= 0; particleIndex--) {
        const particle = particlesRef.current[particleIndex];

        // Fading out near whichever edge is closest
        const closestEdge = Math.min(
          particle.x + particle.translateX - particle.size,
          width - particle.x - particle.translateX - particle.size,
          particle.y + particle.translateY - particle.size,
          height - particle.y - particle.translateY - particle.size
        );
        const edgeFactor = parseFloat(remapValue(closestEdge, 0, EDGE_FADE_PIXELS, 0, 1).toFixed(2));
        if (edgeFactor > 1) {
          particle.alpha = Math.min(particle.alpha + FADE_IN_STEP, particle.targetAlpha);
        }
        else {
          particle.alpha = particle.targetAlpha * edgeFactor;
        }

        // Drifting, plus easing toward the cursor pull
        particle.x += particle.dx;
        particle.y += particle.dy;
        particle.translateX += ((mouseRef.current.x / (staticity / particle.magnetism)) - particle.translateX) / ease;
        particle.translateY += ((mouseRef.current.y / (staticity / particle.magnetism)) - particle.translateY) / ease;

        const isOffScreen = (
          (particle.x < -particle.size) ||
          (particle.x > width + particle.size) ||
          (particle.y < -particle.size) ||
          (particle.y > height + particle.size)
        );
        if (isOffScreen) {
          particlesRef.current.splice(particleIndex, 1);
          addParticle();
        }
        else {
          drawParticle(particle);
        }
      }

      window.requestAnimationFrame(animate);
    }

    resetCanvas();
    animate();
    window.addEventListener("resize", resetCanvas);

    return () => {
      window.removeEventListener("resize", resetCanvas);
    };
  }, [quantity, staticity, ease]);

  // Converting the cursor position to canvas-center coordinates (ignored when outside the canvas)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const bounds = canvas.getBoundingClientRect();
    const { width, height } = canvasSizeRef.current;
    const x = mousePosition.x - bounds.left - (width / 2);
    const y = mousePosition.y - bounds.top - (height / 2);
    const isInside = ((x < width / 2) && (x > -width / 2) && (y < height / 2) && (y > -height / 2));
    if (isInside) {
      mouseRef.current.x = x;
      mouseRef.current.y = y;
    }
  }, [mousePosition.x, mousePosition.y]);

  return (
    <div
      className={cn(className, "bg-gradient-to-tl", "from-white via-slate-200/30 to-white", "dark:from-black dark:via-zinc-600/20 dark:to-black")}
      ref={containerRef}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} />
    </div>
  );
}