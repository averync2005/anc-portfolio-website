"use client";

/**
 * Menu panel that drops down from the header
 */




// ---------------------------------
// Imports
// ---------------------------------

import React from "react";
import { motion } from "framer-motion";
import styles from "./style.module.scss";
import { height } from "../anim";
import Body from "./body/body";
import { links } from "@/components/header/config";
import { cn } from "@/lib/utils";




// ---------------------------------
// Nav
// ---------------------------------

/**
 * Animated wrapper around the link list (setIsActive closes the menu after a click)
 */
export default function Nav({ setIsActive }: { setIsActive: (isActive: boolean) => void }) {
  return (
    <motion.div variants={height} initial="initial" animate="enter" exit="exit" className={styles.nav}>
      <div className={cn(styles.wrapper, "flex justify-end sm:justify-start")}>
        <div className={styles.container}>
          <Body links={links} setIsActive={setIsActive} />
        </div>
      </div>
    </motion.div>
  );
}