/**
 * Framer Motion variants for the menu (open, close, and each link's letters)
 */




// ---------------------------------
// Constants
// ---------------------------------

const EASE_IN_OUT = [0.76, 0, 0.24, 1];
const TRANSITION = { duration: 1, ease: EASE_IN_OUT };  // Shared by every open/close movement




// ---------------------------------
// opacity
// ---------------------------------

// "Menu" and "Close" labels swapping
export const opacity = {
  initial: {
    opacity: 0
  },
  open: {
    opacity: 1,
    transition: { duration: 0.35 }
  },
  closed: {
    opacity: 0,
    transition: { duration: 0.35 }
  }
};




// ---------------------------------
// height
// ---------------------------------

// Menu panel growing open and shrinking shut
export const height = {
  initial: {
    height: 0
  },
  enter: {
    height: "auto",
    transition: TRANSITION
  },
  exit: {
    height: 0,
    transition: TRANSITION
  }
};




// ---------------------------------
// background
// ---------------------------------

// Blurred backdrop filling the screen behind the open menu
export const background = {
  initial: {
    height: 0
  },
  open: {
    height: "100dvh",
    transition: TRANSITION
  },
  closed: {
    height: 0,
    transition: TRANSITION
  }
};




// ---------------------------------
// translate
// ---------------------------------

/**
 * Each letter of a menu link rising in and dropping out
 * - Custom value is [enter delay, exit delay] in seconds (staggers the letters)
 */
export const translate = {
  initial: {
    y: "100%",
    opacity: 0
  },
  enter: (delays: number[]) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 1, ease: EASE_IN_OUT, delay: delays[0] }
  }),
  exit: (delays: number[]) => ({
    y: "100%",
    opacity: 0,
    transition: { duration: 0.7, ease: EASE_IN_OUT, delay: delays[1] }
  })
};