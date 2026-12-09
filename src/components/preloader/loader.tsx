"use client";

/**
 * Full-screen loading overlay (percentage plus a curved bottom edge that flattens as it leaves)
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./style.module.scss";
import { opacity, slideUp } from "./anim";
import { usePreloader } from ".";




// ---------------------------------
// Constants
// ---------------------------------

const CURVE_DEPTH = 300;  // Pixels the bottom edge bulges down before flattening
const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];




// ---------------------------------
// Loader
// ---------------------------------

/**
 * Waits for the window size before drawing (the curve path needs real pixel values)
 */
export default function Loader() {
  const { loadingPercent } = usePreloader();
  const [screenSize, setScreenSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setScreenSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const { width, height } = screenSize;

  // SVG paths for the overlay shape (bulging bottom edge, then flat)
  const curvedPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + CURVE_DEPTH} 0 ${height} L0 0`;
  const flatPath = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;

  const curve = {
    initial: {
      d: curvedPath,
      transition: { duration: 0.7, ease: EASE_IN_OUT }
    },
    exit: {
      d: flatPath,
      transition: { duration: 0.7, ease: EASE_IN_OUT, delay: 0.3 }
    }
  };

  const roundedPercent = (loadingPercent - (loadingPercent % 5)).toFixed(0);  // Steps of 5%

  return (
    <motion.div variants={slideUp} initial="initial" exit="exit" className={styles.introduction}>
      {(width > 0) && (
        <>
          <motion.p variants={opacity} initial="initial" animate="enter">
            {roundedPercent} %
          </motion.p>
          <svg>
            <motion.path variants={curve} initial="initial" exit="exit"></motion.path>
          </svg>
        </>
      )}
    </motion.div>
  );
}