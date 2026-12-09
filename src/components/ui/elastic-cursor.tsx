"use client";

/**
 * Elastic "jelly" cursor (desktop only), adapted from an existing open-source component
 * - An outlined blob trails the cursor with springy physics, stretching in the direction of travel
 * - Hovering anything marked cursor-can-hover snaps the blob around that element
 * - Doubles as the loading bar while the preloader runs
 * - Hides over cross-origin iframes (they swallow mouse events) and inside [data-no-custom-cursor="true"]
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and animation
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

// Hooks and helpers
import { useMouse } from "@/hooks/use-mouse";
import { useMediaQuery } from "@/hooks/use-media-query";
import { usePreloader } from "../preloader";
import { cn } from "@/lib/utils";




// ---------------------------------
// Constants
// ---------------------------------

const CURSOR_DIAMETER = 50;  // Pixels when not hovering anything
const IFRAME_MARGIN = 4;  // Pixels from an iframe's edge that count as entering it
const IFRAME_HIDE_DELAY_MS = 200;
const VELOCITY_GAIN = 1.2;  // Exaggerates stretch relative to actual speed




// ---------------------------------
// Types
// ---------------------------------

// GSAP quickSetters (fast per-frame style writers) for the blob
type BlobSetters = {
  x?: (value: number) => void;
  y?: (value: number) => void;
  rotate?: (value: number) => void;
  scaleX?: (value: number) => void;
  scaleY?: (value: number) => void;
  width?: (value: number) => void;
  height?: (value: number) => void;
  opacity?: (value: number) => void;
};




// ---------------------------------
// useTicker
// ---------------------------------

// Running a callback on every GSAP animation frame while not paused
function useTicker(callback: () => void, isPaused: boolean) {
  useEffect(() => {
    if (!isPaused) {
      gsap.ticker.add(callback);
    }

    return () => {
      gsap.ticker.remove(callback);
    };
  }, [callback, isPaused]);
}




// ---------------------------------
// getStretch
// ---------------------------------

/**
 * How much to squash the blob for a given velocity (0 to 0.35)
 */
function getStretch(velocityX: number, velocityY: number) {
  const speed = Math.sqrt((velocityX ** 2) + (velocityY ** 2));
  return Math.min(speed / 735, 0.35);
}




// ---------------------------------
// getAngleDegrees
// ---------------------------------

// Direction of travel in degrees
function getAngleDegrees(velocityX: number, velocityY: number) {
  return (Math.atan2(velocityY, velocityX) * 180) / Math.PI;
}




// ---------------------------------
// getHoverTargetBounds
// ---------------------------------

/**
 * Bounds of the nearest cursor-can-hover element (the element itself or up to two parents), or null
 */
function getHoverTargetBounds(element: HTMLElement) {
  if (element.classList.contains("cursor-can-hover")) {
    return element.getBoundingClientRect();
  }
  if (element.parentElement?.classList.contains("cursor-can-hover")) {
    return element.parentElement.getBoundingClientRect();
  }
  if (element.parentElement?.parentElement?.classList.contains("cursor-can-hover")) {
    return element.parentElement.parentElement.getBoundingClientRect();
  }

  return null;
}




// ---------------------------------
// ElasticCursor
// ---------------------------------

/**
 * Blob plus a small inverted dot at the exact cursor position
 */
export default function ElasticCursor() {
  const { loadingPercent, isLoading } = usePreloader();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const { x, y } = useMouse();

  const blobRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef({ x: 0, y: 0 });  // Blob position (eased toward the cursor)
  const velocityRef = useRef({ x: 0, y: 0 });
  const settersRef = useRef<BlobSetters>({});
  const isOverIframeRef = useRef(false);  // A ref so the animation loop doesn't re-render

  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hasCursorMoved, setHasCursorMoved] = useState(false);

  // Creating the quickSetters once the blob exists
  useLayoutEffect(() => {
    const blob = blobRef.current;
    settersRef.current = {
      x: gsap.quickSetter(blob, "x", "px") as (value: number) => void,
      y: gsap.quickSetter(blob, "y", "px") as (value: number) => void,
      rotate: gsap.quickSetter(blob, "rotate", "deg") as (value: number) => void,
      scaleX: gsap.quickSetter(blob, "scaleX") as (value: number) => void,
      scaleY: gsap.quickSetter(blob, "scaleY") as (value: number) => void,
      width: gsap.quickSetter(blob, "width", "px") as (value: number) => void,
      height: gsap.quickSetter(blob, "height", "px") as (value: number) => void,
      opacity: gsap.quickSetter([blob, dotRef.current], "opacity") as (value: number) => void
    };
  }, []);

  /**
   * One animation frame
   * - Free-floating: follow the eased position and stretch along the velocity
   * - Hovering or loading: hold still and stay upright
   */
  const loop = useCallback(() => {
    const setters = settersRef.current;
    if (!setters.x || !setters.y || !setters.width || !setters.scaleX || !setters.scaleY || !setters.rotate || !setters.opacity) {
      return;
    }

    const rotation = getAngleDegrees(velocityRef.current.x, velocityRef.current.y);
    const stretch = getStretch(velocityRef.current.x, velocityRef.current.y);

    if (!isHovering && !isLoading) {
      setters.x(positionRef.current.x);
      setters.y(positionRef.current.y);
      setters.width(CURSOR_DIAMETER + stretch * 300);
      setters.rotate(rotation);
      setters.scaleX(1 + stretch);
      setters.scaleY(1 - stretch * 2);
    }
    else {
      setters.rotate(0);
    }

    if (isHidden || isOverIframeRef.current) {
      setters.opacity(0);
    }
    else {
      setters.opacity(1);
    }
  }, [isHovering, isLoading, isHidden]);

  /**
   * Hiding over iframes
   * - Cross-origin iframes swallow mousemove, so a hide timer starts whenever the last move was at an iframe's edge
   * - No blur/focus handlers (they also fire for devtools and the address bar, which would flicker)
   */
  useEffect(() => {
    if (isMobile) {
      return;
    }

    let hideTimer: ReturnType<typeof setTimeout>;

    function handleMove(event: MouseEvent) {
      clearTimeout(hideTimer);
      isOverIframeRef.current = false;

      let isNearIframe = false;
      for (const iframe of Array.from(document.querySelectorAll("iframe"))) {
        const bounds = iframe.getBoundingClientRect();
        if ((bounds.width === 0) || (bounds.height === 0)) {
          continue;  // Collapsed or hidden iframe
        }

        const isInsideX = ((event.clientX >= bounds.left - IFRAME_MARGIN) && (event.clientX <= bounds.right + IFRAME_MARGIN));
        const isInsideY = ((event.clientY >= bounds.top - IFRAME_MARGIN) && (event.clientY <= bounds.bottom + IFRAME_MARGIN));
        if (isInsideX && isInsideY) {
          isNearIframe = true;
        }
      }

      if (isNearIframe) {
        hideTimer = setTimeout(() => {
          isOverIframeRef.current = true;
        }, IFRAME_HIDE_DELAY_MS);
      }
    }

    document.addEventListener("mousemove", handleMove);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      clearTimeout(hideTimer);
    };
  }, [isMobile]);

  /**
   * Reacting to each mouse move (after loading finishes)
   * - Over a hover target: spring the blob around it
   * - Otherwise: back to a circle, easing toward the cursor
   */
  useLayoutEffect(() => {
    if (isMobile || isLoading) {
      return;
    }

    function handleMouseMove(event: MouseEvent) {
      const blob = blobRef.current;
      if (!blob) {
        return;
      }
      setHasCursorMoved(true);

      const target = event.target as HTMLElement;
      if (getHoverTargetBounds(target)) {
        const targetBounds = target.getBoundingClientRect();
        setIsHovering(true);
        gsap.to(blob, { rotate: 0, duration: 0 });
        gsap.to(blob, {
          width: target.offsetWidth + 20,
          height: target.offsetHeight + 20,
          x: targetBounds.left + (targetBounds.width / 2),
          y: targetBounds.top + (targetBounds.height / 2),
          borderRadius: 10,
          duration: 1.5,
          ease: "elastic.out(1, 0.3)"
        });
      }
      else {
        gsap.to(blob, { borderRadius: 50, width: CURSOR_DIAMETER, height: CURSOR_DIAMETER });
        setIsHovering(false);
      }

      // Hiding inside elements that opt out, and showing the normal cursor there
      const shouldHide = (target.closest('[data-no-custom-cursor="true"]') !== null);
      setIsHidden(shouldHide);
      if (shouldHide) {
        document.body.style.cursor = "auto";
      }

      // Springing the blob toward the cursor (velocity = remaining distance, feeds the stretch)
      const cursorX = event.clientX;
      const cursorY = event.clientY;
      gsap.to(positionRef.current, {
        x: cursorX,
        y: cursorY,
        duration: 1.5,
        ease: "elastic.out(1, 0.5)",
        onUpdate: () => {
          velocityRef.current.x = (cursorX - positionRef.current.x) * VELOCITY_GAIN;
          velocityRef.current.y = (cursorY - positionRef.current.y) * VELOCITY_GAIN;
        }
      });

      loop();
    }

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isLoading]);

  // Using the blob as a loading bar while the preloader runs (grows to 200vw at 100%)
  useEffect(() => {
    const blob = blobRef.current;
    if (!blob) {
      return;
    }
    blob.style.height = "2rem";
    blob.style.borderRadius = "1rem";
    blob.style.width = `${loadingPercent * 2}vw`;
  }, [loadingPercent]);

  useTicker(loop, isLoading || !hasCursorMoved || isMobile);

  if (isMobile) {
    return null;
  }

  return (
    <>
      <div
        ref={blobRef}
        id="jelly-id"
        className={cn(
          "w-[50px] h-[50px] border-2 border-black dark:border-white",
          "jelly-blob fixed left-0 top-0 rounded-lg pointer-events-none will-change-transform",
          "translate-x-[-50%] translate-y-[-50%]"
        )}
        style={{ zIndex: 100, backdropFilter: "invert(100%)" }}
      ></div>
      <div
        ref={dotRef}
        className="w-3 h-3 rounded-full fixed translate-x-[-50%] translate-y-[-50%] pointer-events-none transition-none duration-300"
        style={{ top: y, left: x, backdropFilter: "invert(100%)", zIndex: 101 }}
      ></div>
    </>
  );
}