"use client";

/**
 * Toast notification store (call toast() from anywhere, <Toaster /> renders them)
 * - Shared state lives at module level, so every component sees the same toasts
 * - Only one toast shows at a time (a new one replaces the old)
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import type { ToastActionElement, ToastProps } from "@/components/ui/toast";




// ---------------------------------
// Constants
// ---------------------------------

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY_MS = 1000000;  // Time a closed toast stays in memory before removal




// ---------------------------------
// Types
// ---------------------------------

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

type Action =
  | { type: "ADD_TOAST"; toast: ToasterToast }
  | { type: "UPDATE_TOAST"; toast: Partial<ToasterToast> }
  | { type: "DISMISS_TOAST"; toastId?: string }  // No id = dismiss all
  | { type: "REMOVE_TOAST"; toastId?: string };  // No id = remove all

type State = {
  toasts: ToasterToast[];
};




// ---------------------------------
// Shared state
// ---------------------------------

let toastCount = 0;
let memoryState: State = { toasts: [] };
const listeners: Array<(state: State) => void> = [];
const removeTimeouts = new Map<string, ReturnType<typeof setTimeout>>();




// ---------------------------------
// createToastId
// ---------------------------------

function createToastId() {
  toastCount = (toastCount + 1) % Number.MAX_SAFE_INTEGER;
  return toastCount.toString();
}




// ---------------------------------
// queueRemoval
// ---------------------------------

/**
 * Schedules a dismissed toast to be dropped from state (once per toast)
 */
function queueRemoval(toastId: string) {
  if (removeTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    removeTimeouts.delete(toastId);
    dispatch({ type: "REMOVE_TOAST", toastId: toastId });
  }, TOAST_REMOVE_DELAY_MS);

  removeTimeouts.set(toastId, timeout);
}




// ---------------------------------
// reducer
// ---------------------------------

/**
 * Next state for each action
 * - Dismissing closes a toast (plays its exit animation), removing deletes it
 */
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TOAST": {
      const toasts = [action.toast, ...state.toasts].slice(0, TOAST_LIMIT);
      return { toasts };
    }

    case "UPDATE_TOAST": {
      const toasts = [];
      for (const existing of state.toasts) {
        if (existing.id === action.toast.id) {
          toasts.push({ ...existing, ...action.toast });
        }
        else {
          toasts.push(existing);
        }
      }
      return { toasts };
    }

    case "DISMISS_TOAST": {
      const toasts = [];
      for (const existing of state.toasts) {
        const isTarget = ((action.toastId === undefined) || (existing.id === action.toastId));
        if (isTarget) {
          queueRemoval(existing.id);
          toasts.push({ ...existing, open: false });
        }
        else {
          toasts.push(existing);
        }
      }
      return { toasts };
    }

    case "REMOVE_TOAST": {
      if (action.toastId === undefined) {
        return { toasts: [] };
      }

      const toasts = [];
      for (const existing of state.toasts) {
        if (existing.id !== action.toastId) {
          toasts.push(existing);
        }
      }
      return { toasts };
    }
  }
}




// ---------------------------------
// dispatch
// ---------------------------------

// Updating shared state and notifying every mounted useToast()
function dispatch(action: Action) {
  memoryState = reducer(memoryState, action);
  for (const listener of listeners) {
    listener(memoryState);
  }
}




// ---------------------------------
// toast
// ---------------------------------

/**
 * Shows a toast (returns its id plus dismiss and update functions)
 */
function toast(options: Omit<ToasterToast, "id">) {
  const id = createToastId();

  function dismiss() {
    dispatch({ type: "DISMISS_TOAST", toastId: id });
  }

  function update(newOptions: ToasterToast) {
    dispatch({ type: "UPDATE_TOAST", toast: { ...newOptions, id } });
  }

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...options,
      id,
      open: true,
      onOpenChange: (isOpen: boolean) => {
        if (!isOpen) {
          dismiss();
        }
      }
    }
  });

  return { id, dismiss, update };
}




// ---------------------------------
// useToast
// ---------------------------------

/**
 * Current toasts plus toast() and dismiss() for components
 */
function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  // Subscribing to shared state while mounted
  React.useEffect(() => {
    listeners.push(setState);

    return () => {
      const listenerIndex = listeners.indexOf(setState);
      if (listenerIndex > -1) {
        listeners.splice(listenerIndex, 1);
      }
    };
  }, [state]);

  function dismissToast(toastId?: string) {
    dispatch({ type: "DISMISS_TOAST", toastId });
  }

  return { toasts: state.toasts, toast, dismiss: dismissToast };
}




// ---------------------------------
// Export
// ---------------------------------

export { useToast, toast };