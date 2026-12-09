"use client";

/**
 * Hover tooltip (Radix tooltip with the site's popover styling)
 * - TooltipProvider wraps the app once (in providers.tsx)
 * - Tooltip > TooltipTrigger + TooltipContent where one is needed
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";




// ---------------------------------
// Tooltip parts
// ---------------------------------

const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;




// ---------------------------------
// TooltipContent
// ---------------------------------

// Fades and zooms in, sliding from whichever side it opens on
const CONTENT_CLASSES = [
  "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md",
  "animate-in fade-in-0 zoom-in-95",
  "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
  "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2",
  "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
];

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(function TooltipContent({ className, sideOffset = 4, ...otherProps }, ref) {
  return (
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}  // Gap from the trigger in pixels
      className={cn(CONTENT_CLASSES, className)}
      {...otherProps}
    />
  );
});




// ---------------------------------
// Export
// ---------------------------------

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };