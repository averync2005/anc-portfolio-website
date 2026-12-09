"use client";

/**
 * Click-to-open popover (Radix popover, used by the theme toggle's disclaimer)
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";




// ---------------------------------
// Popover parts
// ---------------------------------

const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;




// ---------------------------------
// PopoverContent
// ---------------------------------

// Fades and zooms in, sliding from whichever side it opens on
const CONTENT_CLASSES = [
  "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none",
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
  "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2",
  "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
];

/**
 * Rendered in a portal (sits above everything, not clipped by parents)
 */
const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(function PopoverContent({ className, align = "center", sideOffset = 4, ...otherProps }, ref) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}  // Gap from the trigger in pixels
        className={cn(CONTENT_CLASSES, className)}
        {...otherProps}
      />
    </PopoverPrimitive.Portal>
  );
});




// ---------------------------------
// Export
// ---------------------------------

export { Popover, PopoverTrigger, PopoverContent };