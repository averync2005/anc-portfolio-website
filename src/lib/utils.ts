/**
 * Shared helpers
 */




// ---------------------------------
// Imports
// ---------------------------------

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";




// ---------------------------------
// cn
// ---------------------------------

/**
 * Joins Tailwind class names, dropping falsy ones and resolving conflicts (the later class wins)
 */
export function cn(...classNames: ClassValue[]) {
  return twMerge(clsx(classNames));
}