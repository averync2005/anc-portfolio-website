"use client";

/**
 * Fixed top bar (theme toggle plus a menu button that opens the full-screen nav)
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and animation
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Styles and animation variants
import styles from "./style.module.scss";
import { opacity, background } from "./anim";

// Components
import Nav from "./nav";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";




// ---------------------------------
// Header
// ---------------------------------

/**
 * Bar background turns solid while the menu is open, transparent otherwise
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Framer Motion variant names ("Menu" label shows while closed, "Close" while open)
  let menuState = "closed";
  let menuLabelState = "open";
  let barBackground = "transparent";
  if (isMenuOpen) {
    menuState = "open";
    menuLabelState = "closed";
    barBackground = "hsl(var(--background) / .8)";
  }

  return (
    <motion.header
      className={cn(styles.header, "transition-colors delay-100 duration-500 ease-in z-[1000]")}
      style={{ background: barBackground }}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className={cn(styles.bar, "flex items-center justify-between")}>
        <FunnyThemeToggle className="w-6 h-6 mr-4 hidden md:flex" />
        <Button
          variant="ghost"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={cn(styles.el, "m-0 p-0 h-6 bg-transparent flex items-center justify-center")}
        >
          {/* "Menu" and "Close" swap places (desktop only) */}
          <div className="relative hidden md:flex items-center">
            <motion.p variants={opacity} animate={menuLabelState}>
              Menu
            </motion.p>
            <motion.p variants={opacity} animate={menuState}>
              Close
            </motion.p>
          </div>
          <div className={cn(styles.burger, isMenuOpen && styles.burgerActive)}></div>
        </Button>
      </div>

      <motion.div variants={background} initial="initial" animate={menuState} className={styles.background}></motion.div>

      <AnimatePresence mode="wait">
        {isMenuOpen && <Nav setIsActive={setIsMenuOpen} />}
      </AnimatePresence>
    </motion.header>
  );
}