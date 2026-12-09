/**
 * Card container and its layout pieces (header, title, description, content)
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import { cn } from "@/lib/utils";




// ---------------------------------
// Card
// ---------------------------------

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function Card({ className, ...otherProps }, ref) {
    return (
      <div
        ref={ref}
        className={cn("rounded-lg border bg-card text-card-foreground shadow-sm pointer-events-auto", className)}
        {...otherProps}
      />
    );
  }
);




// ---------------------------------
// CardHeader
// ---------------------------------

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function CardHeader({ className, ...otherProps }, ref) {
    return <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...otherProps} />;
  }
);




// ---------------------------------
// CardTitle
// ---------------------------------

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  function CardTitle({ className, ...otherProps }, ref) {
    return <h3 ref={ref} className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...otherProps} />;
  }
);




// ---------------------------------
// CardDescription
// ---------------------------------

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  function CardDescription({ className, ...otherProps }, ref) {
    return <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...otherProps} />;
  }
);




// ---------------------------------
// CardContent
// ---------------------------------

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function CardContent({ className, ...otherProps }, ref) {
    return <div ref={ref} className={cn("p-6 pt-0", className)} {...otherProps} />;
  }
);




// ---------------------------------
// Export
// ---------------------------------

export { Card, CardHeader, CardTitle, CardDescription, CardContent };