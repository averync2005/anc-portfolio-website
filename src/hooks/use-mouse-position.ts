/**
 * Hook that tracks the cursor's position in the window
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useEffect, useState } from "react";




// ---------------------------------
// Types
// ---------------------------------

type MousePosition = {
  x: number;
  y: number;
};




// ---------------------------------
// useMousePosition
// ---------------------------------

/**
 * Cursor x and y in viewport pixels, updated on every mouse move
 */
export function useMousePosition(): MousePosition {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(event: MouseEvent) {
      setMousePosition({ x: event.clientX, y: event.clientY });
    }

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return mousePosition;
}