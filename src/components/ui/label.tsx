"use client";

/**
 * Form field label (Radix label, so clicking it focuses its input)
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "@/lib/utils";




// ---------------------------------
// Label
// ---------------------------------

// Dims itself when its input is disabled (peer-disabled)
const LABEL_CLASSES = "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70";

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(function Label({ className, ...otherProps }, ref) {
  return <LabelPrimitive.Root ref={ref} className={cn(LABEL_CLASSES, className)} {...otherProps} />;
});

export { Label };