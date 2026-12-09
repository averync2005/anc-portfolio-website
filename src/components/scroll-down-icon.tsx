"use client";

/**
 * Animated "scroll down" mouse icon at the bottom of the hero (hides once the page scrolls)
 */




// ---------------------------------
// Imports
// ---------------------------------

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";




// ---------------------------------
// Constants
// ---------------------------------

const HIDE_AFTER_PIXELS = 10;  // Scroll distance before the icon fades out




// ---------------------------------
// ScrollDownIcon
// ---------------------------------

/**
 * Outlined pill with a dot that keeps sliding down and fading
 */
export default function ScrollDownIcon() {
  const [isShown, setIsShown] = useState(true);

  useEffect(() => {
    function handleScroll() {
      setIsShown(window.scrollY <= HIDE_AFTER_PIXELS);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {isShown && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="w-fit min-h-[50px] p-1 border-2 rounded-full border-gray-500 dark:border-white"
        >
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: [0, 25], opacity: [1, 0] }}  // Slides 25 px down while fading out
            transition={{ duration: 1, ease: "easeOut", repeat: Infinity, repeatDelay: 1 }}
            className="w-3 h-3 rounded-full bg-gray-500 dark:bg-white"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}