"use client";

/**
 * Toast notification parts (Radix toast)
 * - Slides in from the top on phones and the bottom right on larger screens
 * - Swipe right to dismiss
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";




// ---------------------------------
// ToastProvider and ToastViewport
// ---------------------------------

const ToastProvider = ToastPrimitives.Provider;

// Stack of visible toasts (top on phones, bottom right on larger screens)
const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(function ToastViewport({ className, ...otherProps }, ref) {
  return (
    <ToastPrimitives.Viewport
      ref={ref}
      className={cn(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        className
      )}
      {...otherProps}
    />
  );
});




// ---------------------------------
// Toast
// ---------------------------------

const toastVariants = cva(
  [
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all",
    "data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]",
    "data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none",
    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out",
    "data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full",
    "data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full"
  ],
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & VariantProps<typeof toastVariants>
>(function Toast({ className, variant, ...otherProps }, ref) {
  return <ToastPrimitives.Root ref={ref} className={cn(toastVariants({ variant }), className)} {...otherProps} />;
});




// ---------------------------------
// ToastClose
// ---------------------------------

// X button that appears on hover
const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(function ToastClose({ className, ...otherProps }, ref) {
  return (
    <ToastPrimitives.Close
      ref={ref}
      className={cn(
        [
          "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity",
          "hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100",
          "group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50",
          "group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600"
        ],
        className
      )}
      toast-close=""
      {...otherProps}
    >
      <X className="h-4 w-4" />
    </ToastPrimitives.Close>
  );
});




// ---------------------------------
// ToastTitle and ToastDescription
// ---------------------------------

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(function ToastTitle({ className, ...otherProps }, ref) {
  return <ToastPrimitives.Title ref={ref} className={cn("text-sm font-semibold", className)} {...otherProps} />;
});

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(function ToastDescription({ className, ...otherProps }, ref) {
  return <ToastPrimitives.Description ref={ref} className={cn("text-sm opacity-90", className)} {...otherProps} />;
});




// ---------------------------------
// Export
// ---------------------------------

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;
type ToastActionElement = React.ReactElement;  // Optional button inside a toast

export { type ToastProps, type ToastActionElement, ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription, ToastClose };