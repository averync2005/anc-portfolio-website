"use client";

/**
 * Hidden console easter egg
 * - Opening devtools prints a hint to type "Avery" in the console
 * - Typing it unlocks the Nyan Cat (press n on the page)
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useEffect } from "react";
import { useDevToolsOpen } from "@/hooks/use-devtools-open";
import NyanCat from "./nyan-cat";




// ---------------------------------
// Constants
// ---------------------------------

// Console text styles (black pill with colored text)
const PILL = "font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;";
const GOLD = `color: #FFD700; ${PILL} margin-top: 20px`;
const GREEN = `color: #00FF00; ${PILL}`;
const ORANGE = "color: #FF4500; font-size: 18px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top: 10px";
const PINK = `color: #FF69B4; ${PILL}`;

const SECRET_WORDS = ["avery", "Avery", "AVERY"];
const SECOND_HINT_DELAY_MS = 5000;




// ---------------------------------
// EasterEggs
// ---------------------------------

/**
 * Prints the first hint once devtools open, and turns each spelling of "Avery" into a console command
 * - Each command is a window getter (typing the word reads it, which runs the reveal)
 */
export default function EasterEggs() {
  const { isDevToolsOpen } = useDevToolsOpen();

  useEffect(() => {
    if (!isDevToolsOpen) {
      return;
    }

    console.clear();
    console.log(
      "%cWhoa, look at you! 🕵️‍♂️\nYou found the secret console. Impressive.\nWant to see something cool? ✨\nType %cAvery%c and hit enter 🎩",
      GOLD,
      GREEN,
      GOLD
    );

    function revealSecret() {
      console.log("%c✨ There we go! ✨\n\nYou found me. Builder. Engineer. Rock climber.\nNot impressed yet? I also make robots. 🤖🛸", ORANGE);
      (window as unknown as { nyanUnlocked: boolean }).nyanUnlocked = true;

      // Second hint after a pause
      setTimeout(() => {
        console.log("%cOne more secret 🤫\n\nClose devtools, go back to the page, and press %cn%c. You're welcome. 🌈🐱", PINK, GREEN, PINK);
      }, SECOND_HINT_DELAY_MS);

      return "";
    }

    for (const word of SECRET_WORDS) {
      if (!Object.prototype.hasOwnProperty.call(window, word)) {
        Object.defineProperty(window, word, { get: revealSecret });
      }
    }
  }, [isDevToolsOpen]);

  return <NyanCat />;
}