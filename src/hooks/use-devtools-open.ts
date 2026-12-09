/**
 * Hook that notices when the visitor opens browser devtools (starts the console easter egg)
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useEffect, useState } from "react";
import { addListener, launch, stop } from "devtools-detector";




// ---------------------------------
// useDevToolsOpen
// ---------------------------------

/**
 * Flips to true the first time devtools open, then stops checking
 */
export function useDevToolsOpen() {
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);

  useEffect(() => {
    function handleDevToolsChange(isOpen: boolean) {
      if (isOpen) {
        setIsDevToolsOpen(true);
        stop();  // Only needs to fire once
      }
    }

    addListener(handleDevToolsChange);
    launch();

    return () => {
      stop();
    };
  }, []);

  return { isDevToolsOpen };
}