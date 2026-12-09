"use client";

/**
 * Menu link list (each link's letters animate in one at a time)
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and Next
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

// Styles and animation
import styles from "./style.module.scss";
import { translate } from "../../anim";
import { cn } from "@/lib/utils";

// Types and components
import { Link as LinkType } from "@/types";
import FunnyThemeToggle from "@/components/theme/funny-theme-toggle";




// ---------------------------------
// splitIntoLetters
// ---------------------------------

/**
 * One animated <span> per letter
 * - Letters enter left to right and leave right to left
 */
function splitIntoLetters(word: string) {
  const letters: JSX.Element[] = [];

  for (let letterIndex = 0; letterIndex < word.length; letterIndex++) {
    const enterDelay = letterIndex * 0.02;
    const exitDelay = (word.length - letterIndex) * 0.01;

    letters.push(
      <motion.span
        className="pointer-events-none"
        custom={[enterDelay, exitDelay]}
        variants={translate}
        initial="initial"
        animate="enter"
        exit="exit"
        key={word[letterIndex] + letterIndex}
      >
        {word[letterIndex]}
      </motion.span>
    );
  }

  return letters;
}




// ---------------------------------
// Body
// ---------------------------------

type BodyProps = {
  links: LinkType[];
  setIsActive: (isActive: boolean) => void;
};

/**
 * Links plus the phone-only theme toggle
 * - The link for the current page and section is underlined
 */
export default function Body({ links, setIsActive }: BodyProps) {
  const params = useParams();
  const [currentHref, setCurrentHref] = useState("/");

  // Rechecking the URL whenever the route changes
  useEffect(() => {
    setCurrentHref(window.location.pathname + window.location.hash);
  }, [params]);

  return (
    <div className={cn(styles.body, "flex flex-col items-end md:flex-row")}>
      <FunnyThemeToggle className="w-6 h-6 mr-6 flex md:hidden" />
      {/* .map returns one menu link per entry (JSX can't hold a for-loop) */}
      {links.map((link) => {
        const isCurrent = (currentHref === link.href);

        return (
          <Link key={link.href} href={link.href} target={link.target} className="cursor-can-hover rounded-lg">
            <motion.p
              className={cn(
                "rounded-lg transition-colors duration-200 hover:text-foreground",
                isCurrent && "text-foreground underline",
                !isCurrent && "text-muted-foreground"
              )}
              onClick={() => setIsActive(false)}
            >
              {splitIntoLetters(link.title)}
            </motion.p>
          </Link>
        );
      })}
    </div>
  );
}