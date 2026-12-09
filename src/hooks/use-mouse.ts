/**
 * Hook that tracks the cursor's position, plus optional movement angle and speed (drives the elastic cursor)
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useEffect, useState } from "react";




// ---------------------------------
// Types
// ---------------------------------

type UseMouseOptions = {
  allowPage?: boolean;  // Page coordinates (include scroll) instead of viewport coordinates
  allowAngle?: boolean;  // Track the direction of the last movement
  allowAcceleration?: boolean;  // Track how far the cursor moved since the last event
};




// ---------------------------------
// useMouse
// ---------------------------------

/**
 * Cursor position, movement angle (radians), and acceleration (pixels moved since the last event)
 */
export function useMouse({ allowPage, allowAngle, allowAcceleration }: UseMouseOptions = {}) {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [angle, setAngle] = useState(0);
  const [acceleration, setAcceleration] = useState(0);

  useEffect(() => {
    function handleMouseMove(event: MouseEvent) {
      if (allowPage) {
        setX(event.pageX);
        setY(event.pageY);
      }
      else {
        setX(event.clientX);
        setY(event.clientY);
      }

      if (allowAcceleration) {
        setAcceleration(Math.abs(event.movementX) + Math.abs(event.movementY));
      }
      if (allowAngle) {
        setAngle(Math.atan2(event.movementY, event.movementX));  // Direction of travel
      }
    }

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [allowPage, allowAngle, allowAcceleration]);

  return { x, y, angle, acceleration };
}