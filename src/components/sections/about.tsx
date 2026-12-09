"use client";

/**
 * About section
 * - Bio paragraphs on the left
 * - Portrait plus an endless scrolling photo rail on the right
 * - Photos come from public/assets/about/ automatically (a file named "portrait" with any extension is the portrait)
 * - Rail photos show in filename order, and their filenames double as alt text
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and animation
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

// Assets
import type { AssetFile } from "@/app/api/assets/route";
import { useAssetFolder } from "@/hooks/use-asset-folder";
import { getPhotoAlt } from "@/lib/photos";

// Components
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";




// ---------------------------------
// Constants
// ---------------------------------

// Files
const ABOUT_FOLDER = "assets/about";
const PORTRAIT_NAME = "portrait";  // Matched without the extension, any capitalization

// Bio (one string per paragraph, the contact link goes after the last one)
const PARAGRAPHS = [
  "I grew up in Morningside Heights in Manhattan. In high school I did youth advocacy with Citizens' Committee for Children of New York. I also helped run events and competed in Model UN. That work taught me how to hold my own in a room and lead a conversation. Over time, though, I found myself wanting to help build the solutions we were discussing. That's a big part of why I chose engineering.",
  "At Lehigh University I study Computer Engineering alongside IDEAS (Integrated Degree in Engineering, Arts and Sciences), an interdisciplinary honors program. In my first year I joined a research fellowship on plastic waste in the Philippines. Through it I coauthored a paper published at IEEE GHTC 2024, a conference on technology for humanitarian challenges. Since then I've had two software internships. The first was at a car-leasing startup in New York. The second was at DNV, a global energy and risk management company. On campus I'm President of the Lehigh University Space Initiative (LUSI). LUSI is an engineering, space, and robotics club. I also founded Lehigh's chapter of BridgeUSA, a national organization for respectful political discussion.",
  "I love being in the middle of a hard problem with a good group of people. That part hasn't changed since high school.",
  "I'm driven by the belief that engineering and entrepreneurship are two of the key tools capable of addressing today's global problems. The fields I'm most drawn to are embodied AI, deployment and automation engineering, and IoT. Embodied AI means robots and devices that use AI to act in the physical world. IoT (the Internet of Things) means networks of connected sensors and devices. I'm most excited when that work helps people directly. For example, sensor networks can help farms use less water, and robots can inspect aging bridges.",
  "Outside of engineering, I've been rock climbing since I was 13. I competed for a while, and I still climb every week. I also lift and read a lot, from online serials to paperbacks. There's almost always music playing, and I usually have a random personal project going. Most of all, I love spending time outside with friends."
];

const FALLBACK_ALT = "Photo of Avery Nudell-Cook";
const PORTRAIT_ALT = "Portrait of Avery Nudell-Cook";




// ---------------------------------
// isPortrait
// ---------------------------------

// Portrait = any image whose name (minus extension) is "portrait"
function isPortrait(file: AssetFile) {
  const baseName = file.name.replace(/\.[^.]+$/, "").toLowerCase();
  return ((file.kind === "image") && (baseName === PORTRAIT_NAME));
}




// ---------------------------------
// fadeUp
// ---------------------------------

/**
 * Framer Motion props for a fade-and-rise entrance, played once when scrolled into view
 */
function fadeUp(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: "easeOut", delay },
    viewport: { once: true, margin: "-60px" }
  };
}




// ---------------------------------
// PhotoRail
// ---------------------------------

/**
 * Vertical photo strip that scrolls with wheel or touch input and wraps around seamlessly
 * - Renders the list twice and shifts by one copy's height to fake an infinite loop
 * - Eases toward the target offset every animation frame
 */
function PhotoRail({ photos }: { photos: AssetFile[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const currentOffsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const touchStartYRef = useRef(0);

  const loopedPhotos = useMemo(() => [...photos, ...photos], [photos]);  // Two copies for the seamless wrap

  // Resetting the scroll position whenever the photo set changes
  useEffect(() => {
    currentOffsetRef.current = 0;
    targetOffsetRef.current = 0;
  }, [photos]);

  useEffect(() => {
    const container = containerRef.current;
    const list = listRef.current;
    if (!container || !list) {
      return;
    }

    function getCopyHeight() {
      return (list!.scrollHeight / 2);
    }

    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      event.stopPropagation();
      targetOffsetRef.current += event.deltaY;
    }

    function handleTouchStart(event: TouchEvent) {
      touchStartYRef.current = event.touches[0].clientY;
    }

    function handleTouchMove(event: TouchEvent) {
      event.preventDefault();
      targetOffsetRef.current += touchStartYRef.current - event.touches[0].clientY;
      touchStartYRef.current = event.touches[0].clientY;
    }

    function tick() {
      currentOffsetRef.current += (targetOffsetRef.current - currentOffsetRef.current) * 0.1;  // Easing 10% of the remaining distance per frame

      const copyHeight = getCopyHeight();
      if (copyHeight > 0) {
        let shownOffset = currentOffsetRef.current % copyHeight;
        if (shownOffset < 0) {
          shownOffset += copyHeight;
        }
        list!.style.transform = `translateY(-${shownOffset}px)`;

        // Rebasing both offsets after many loops (prevents float drift in long sessions)
        if (Math.abs(currentOffsetRef.current) > (copyHeight * 100)) {
          const shift = Math.floor(currentOffsetRef.current / copyHeight) * copyHeight;
          currentOffsetRef.current -= shift;
          targetOffsetRef.current -= shift;
        }
      }

      frameRef.current = requestAnimationFrame(tick);
    }

    frameRef.current = requestAnimationFrame(tick);
    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="overflow-hidden max-h-[25rem] rounded-b-xl" style={{ touchAction: "none" }} data-lenis-prevent>
      {/* pb-3 matches gap-3 so scrollHeight / 2 is exactly one copy's height */}
      <div ref={listRef} className="flex flex-col gap-3 pb-3 will-change-transform">
        {loopedPhotos.map((photo, photoIndex) => {
          let altText = "";  // Second copy is decorative (screen readers skip it)
          if (photoIndex < photos.length) {
            altText = getPhotoAlt(photo.name, FALLBACK_ALT);
          }

          return (
            <div
              key={photoIndex}
              className="w-full aspect-[4/3] shrink-0 rounded-xl overflow-hidden border border-border bg-secondary/20"
            >
              {(photo.kind === "image") && (
                <img src={photo.src} alt={altText} className="w-full h-full object-cover" loading="lazy" />
              )}
              {(photo.kind === "video") && (
                <video src={photo.src} className="w-full h-full object-cover" autoPlay muted loop playsInline />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}




// ---------------------------------
// AboutSection
// ---------------------------------

/**
 * Bio copy next to the portrait and photo rail (each side only shows if its photos exist)
 */
export default function AboutSection() {
  const files = useAssetFolder(ABOUT_FOLDER);

  // Splitting the folder into the portrait and everything else
  let portrait: AssetFile | null = null;
  const railPhotos: AssetFile[] = [];
  for (const file of files) {
    if ((portrait === null) && isPortrait(file)) {
      portrait = file;
    }
    else {
      railPhotos.push(file);
    }
  }

  return (
    <SectionWrapper id="about" className="max-w-5xl mx-auto px-4 md:px-8 py-20 min-h-screen flex flex-col justify-center">
      <SectionHeader id="about" title="About" className="mb-12" />

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-16 md:items-start">
        {/* Bio */}
        <div className="md:col-span-3 space-y-5 font-sans text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {/* .map returns one paragraph per string (JSX can't hold a for-loop) */}
          {PARAGRAPHS.map((text, paragraphIndex) => (
            <motion.p key={paragraphIndex} {...fadeUp(paragraphIndex * 0.08)}>
              {text}
            </motion.p>
          ))}

          <motion.p {...fadeUp(PARAGRAPHS.length * 0.08)}>
            <Link
              href="#contact"
              className="text-foreground underline underline-offset-4 decoration-border hover:decoration-primary transition-colors duration-200"
            >
              Working on something in this space? I&apos;d love to hear about it.
            </Link>
          </motion.p>
        </div>

        {/* Portrait and photo rail */}
        <motion.div className="md:col-span-2 flex flex-col gap-3" {...fadeUp(0.15)}>
          {portrait && (
            <div className="w-full shrink-0 max-h-72 rounded-xl overflow-hidden border border-border bg-secondary/20">
              <img
                src={portrait.src}
                alt={PORTRAIT_ALT}
                className="w-full h-full object-cover"
                style={{ aspectRatio: "4/5", maxHeight: "18rem" }}
              />
            </div>
          )}

          {(railPhotos.length > 0) && (
            <div className="rounded-xl border border-border overflow-hidden bg-secondary/10">
              <div className="flex items-center gap-3 px-3 py-2 border-b border-border">
                <span className="font-sans text-xs text-muted-foreground/50 tracking-widest uppercase">Photos</span>
                <div className="h-px flex-1 bg-border" />
                <span className="font-sans text-xs text-muted-foreground/30">scroll</span>
              </div>
              <PhotoRail photos={railPhotos} />
            </div>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}