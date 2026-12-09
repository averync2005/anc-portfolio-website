/**
 * Framer Motion variants for the loading screen
 */




// ---------------------------------
// opacity
// ---------------------------------

// Percentage text fading in
export const opacity = {
  initial: {
    opacity: 0
  },
  enter: {
    opacity: 0.75,
    transition: { duration: 1, delay: 0.2 }
  }
};




// ---------------------------------
// slideUp
// ---------------------------------

// Whole loading screen sliding up off the page when it exits
export const slideUp = {
  initial: {
    top: 0
  },
  exit: {
    top: "-100dvh",
    transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
  }
};