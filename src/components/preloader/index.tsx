"use client";

/**
 * Loading screen and the context that tells the rest of the site when loading is done
 * - Counts 0 to 100% over 2.5 seconds, then slides away
 * - usePreloader() gives isLoading (hero waits for it) and loadingPercent (elastic cursor bar)
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and animation
import { useState, useEffect, createContext, ReactNode, useContext, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import gsap from "gsap";

// Components
import Loader from "./loader";




// ---------------------------------
// Constants
// ---------------------------------

const LOADING_SECONDS = 2.5;




// ---------------------------------
// Context
// ---------------------------------

type PreloaderState = {
  isLoading: boolean;
  loadingPercent: number;
};

const preloaderContext = createContext<PreloaderState>({ isLoading: true, loadingPercent: 0 });




// ---------------------------------
// usePreloader
// ---------------------------------

export function usePreloader() {
  return useContext(preloaderContext);
}




// ---------------------------------
// Preloader
// ---------------------------------

/**
 * Wraps the app, showing the loader on top of the page until the count finishes
 */
export default function Preloader({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingPercent, setLoadingPercent] = useState(0);
  const progressRef = useRef({ value: 0 });  // GSAP tweens this object (it can't tween React state directly)

  useEffect(() => {
    const tween = gsap.to(progressRef.current, {
      value: 100,
      duration: LOADING_SECONDS,
      ease: "slow(0.7,0.7,false)",  // Slower in the middle
      onUpdate: () => setLoadingPercent(progressRef.current.value),
      onComplete: () => setIsLoading(false)
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <preloaderContext.Provider value={{ isLoading, loadingPercent }}>
      <AnimatePresence mode="wait">
        {isLoading && <Loader />}
      </AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}