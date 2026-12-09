/**
 * Light/dark theme toggle with a joke at each switch
 * - Dark to light opens a popover warning first
 * - Light to dark switches right away and shows a toast
 * - The new theme spreads out from the button in a circle (where the browser supports view transitions)
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and theme
import * as React from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";

// Icons and UI
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";

// Content
import { useToast } from "@/hooks/use-toast";
import { themeDisclaimers } from "@/data/constants";




// ---------------------------------
// Constants
// ---------------------------------

const REVEAL_MS = 500;  // Length of the circular reveal

// Sun shows in light mode, moon in dark (they rotate and scale into each other)
const SUN_CLASSES = "h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all duration-500 dark:-rotate-90 dark:scale-0 pointer-events-none";
const MOON_CLASSES = "absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all duration-500 dark:rotate-0 dark:scale-100 pointer-events-none";




// ---------------------------------
// switchTheme
// ---------------------------------

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

/**
 * Applies a theme, spreading it out from the clicked button in a growing circle
 * - Falls back to an instant switch in browsers without view transitions
 */
async function switchTheme(setTheme: (theme: string) => void, newTheme: string, event: React.MouseEvent) {
  const viewDocument = document as ViewTransitionDocument;
  if (!viewDocument.startViewTransition) {
    setTheme(newTheme);
    return;
  }

  // Circle center at the button, radius big enough to reach the farthest corner
  const bounds = (event.target as HTMLElement).getBoundingClientRect();
  const centerX = bounds.left + (bounds.width / 2);
  const centerY = bounds.top + (bounds.height / 2);
  const distanceRight = window.innerWidth - bounds.left;
  const distanceDown = window.innerHeight - bounds.top;
  const maxRadius = Math.hypot(Math.max(bounds.left, distanceRight), Math.max(bounds.top, distanceDown));

  const transition = viewDocument.startViewTransition(() => {
    flushSync(() => setTheme(newTheme));  // Theme must change synchronously inside the transition
  });
  await transition.ready;

  document.documentElement.animate(
    { clipPath: [`circle(0px at ${centerX}px ${centerY}px)`, `circle(${maxRadius}px at ${centerX}px ${centerY}px)`] },
    { duration: REVEAL_MS, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
  );
}




// ---------------------------------
// FunnyThemeToggle
// ---------------------------------

/**
 * Sun/moon button (the jokes cycle through themeDisclaimers in order)
 */
export default function FunnyThemeToggle({ className }: { className?: string }) {
  const { setTheme, theme } = useTheme();
  const { toast } = useToast();
  const [switchCounts, setSwitchCounts] = React.useState({ dark: 0, light: 0 });

  const lightWarning = themeDisclaimers.light[switchCounts.light % themeDisclaimers.light.length];

  function goLight(event: React.MouseEvent) {
    setSwitchCounts({ dark: switchCounts.dark, light: switchCounts.light + 1 });
    switchTheme(setTheme, "light", event);
  }

  function goDark(event: React.MouseEvent) {
    const darkMessage = themeDisclaimers.dark[switchCounts.dark % themeDisclaimers.dark.length];
    setSwitchCounts({ dark: switchCounts.dark + 1, light: switchCounts.light });
    toast({
      description: darkMessage,
      className: "top-0 right-0 flex fixed md:max-w-[420px] md:top-16 md:right-4"
    });
    switchTheme(setTheme, "dark", event);
  }

  if (theme === "light") {
    return (
      <Button variant="outline" size="icon" className={cn("border-none bg-transparent", className)} onClick={goDark}>
        <Sun className={SUN_CLASSES} />
        <Moon className={MOON_CLASSES} />
        <span className="sr-only">Toggle theme</span>
      </Button>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className={cn("border-none bg-transparent", className)}>
          <Sun className={SUN_CLASSES} />
          <Moon className={MOON_CLASSES} />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="z-[99999] flex flex-col items-center gap-2 font-sans">
        <p className="text-sm text-center">{lightWarning}</p>
        <Button onClick={goLight}>Go Light</Button>
      </PopoverContent>
    </Popover>
  );
}