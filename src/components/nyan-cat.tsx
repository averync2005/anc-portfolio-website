"use client";

/**
 * Nyan Cat easter egg (each press of n sends a cat across the screen, once unlocked in the console)
 */




// ---------------------------------
// Imports
// ---------------------------------

import React, { useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";




// ---------------------------------
// Constants
// ---------------------------------

const FLIGHT_SECONDS = 5;




// ---------------------------------
// NyanCat
// ---------------------------------

/**
 * Full-screen layer behind the page that holds every cat currently flying
 */
export default function NyanCat() {
  const [catIds, setCatIds] = useState<string[]>([]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isUnlocked = (window as unknown as { nyanUnlocked?: boolean }).nyanUnlocked;
      if ((event.key === "n") && isUnlocked) {
        const newId = (Math.random() * 100000).toFixed();
        setCatIds((currentIds) => [...currentIds, newId]);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Removing a cat once it leaves the screen
  function removeCat(finishedId: string) {
    setCatIds((currentIds) => {
      const remainingIds = [];
      for (const catId of currentIds) {
        if (catId !== finishedId) {
          remainingIds.push(catId);
        }
      }
      return remainingIds;
    });
  }

  return (
    <div className="fixed left-0 top-0 w-screen h-screen overflow-hidden z-[-1]">
      {/* .map returns one flying cat per id (JSX can't hold a for-loop) */}
      {catIds.map((catId) => (
        <FlyingCat key={catId} onFinished={() => removeCat(catId)} />
      ))}
    </div>
  );
}




// ---------------------------------
// FlyingCat
// ---------------------------------

/**
 * One cat crossing left to right at a random height
 */
function FlyingCat({ onFinished }: { onFinished: () => void }) {
  const [heightOnScreen] = useState(`${Math.random() * 100}vh`);  // Picked once per cat
  const controls = useAnimationControls();

  useEffect(() => {
    controls.start({
      x: "100vw",
      y: heightOnScreen,
      transition: { duration: FLIGHT_SECONDS, ease: "linear" }
    });
  }, [controls, heightOnScreen]);

  return (
    <motion.div initial={{ x: "-20vw", y: heightOnScreen }} animate={controls} onAnimationComplete={onFinished}>
      <img src="/assets/nyan-cat.gif" className="fixed z-10 h-40 w-auto" alt="Nyan Cat" />
    </motion.div>
  );
}