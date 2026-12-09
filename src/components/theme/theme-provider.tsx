"use client";

/**
 * Light and dark theme provider (thin wrapper so server files can import it)
 */




// ---------------------------------
// Imports
// ---------------------------------

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes/dist/types";




// ---------------------------------
// ThemeProvider
// ---------------------------------

/**
 * Passes every option straight through to next-themes
 */
export function ThemeProvider({ children, ...otherProps }: ThemeProviderProps) {
  return <NextThemesProvider {...otherProps}>{children}</NextThemesProvider>;
}