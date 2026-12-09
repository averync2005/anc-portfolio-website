/**
 * Tailwind config
 * - Theme colors read the CSS variables in globals.css (so light/dark switching is pure CSS)
 * - Two fonts: sans (Inter, reading text) and display (Archivo Black, headings)
 * - Every Tailwind color is also exposed as a CSS variable (ex. var(--zinc-800))
 */




// ---------------------------------
// Imports
// ---------------------------------

import type { Config, PluginAPI } from "tailwindcss/types/config";
import animatePlugin from "tailwindcss-animate";

const flattenColorPalette = require("tailwindcss/lib/util/flattenColorPalette").default;  // Internal helper with no type file




// ---------------------------------
// addVariablesForColors
// ---------------------------------

/**
 * Plugin that adds each Tailwind color as a global CSS variable (ex. --gray-200)
 */
function addVariablesForColors({ addBase, theme }: PluginAPI) {
  const allColors: Record<string, string> = flattenColorPalette(theme("colors"));

  const colorVariables: Record<string, string> = {};
  for (const colorName of Object.keys(allColors)) {
    colorVariables[`--${colorName}`] = allColors[colorName];
  }

  addBase({ ":root": colorVariables });
}




// ---------------------------------
// Config
// ---------------------------------

const config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px"
      }
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"]
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        brand: "var(--brand)",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        }
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)"
      }
    }
  },
  plugins: [animatePlugin, addVariablesForColors]
} satisfies Config;




// ---------------------------------
// Export
// ---------------------------------

export default config;