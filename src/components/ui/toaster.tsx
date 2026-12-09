"use client";

/**
 * Renders every active toast notification (mounted once in providers.tsx)
 */




// ---------------------------------
// Imports
// ---------------------------------

import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";




// ---------------------------------
// Toaster
// ---------------------------------

/**
 * Title, description, optional action button, and a close button per toast
 */
export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {/* .map returns one toast per message (JSX can't hold a for-loop) */}
      {toasts.map(({ id, title, description, action, ...otherProps }) => (
        <Toast key={id} {...otherProps}>
          <div className="grid gap-1">
            {title && <ToastTitle>{title}</ToastTitle>}
            {description && <ToastDescription>{description}</ToastDescription>}
          </div>
          {action}
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}