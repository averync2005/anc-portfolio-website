/**
 * Hook that tracks whether a CSS media query currently matches
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useEffect, useState } from "react";




// ---------------------------------
// useMediaQuery
// ---------------------------------

/**
 * True while the query matches (ex. "(max-width: 768px)" for phones), updating on resize
 */
export function useMediaQuery(query: string) {
  const [isMatch, setIsMatch] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    function handleChange(event: MediaQueryListEvent) {
      setIsMatch(event.matches);
    }

    mediaQuery.addEventListener("change", handleChange);
    setIsMatch(mediaQuery.matches);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [query]);

  return isMatch;
}