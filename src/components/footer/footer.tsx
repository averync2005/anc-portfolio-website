/**
 * Page footer (copyright line and social links)
 */




// ---------------------------------
// Imports
// ---------------------------------

import React from "react";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";




// ---------------------------------
// Footer
// ---------------------------------

/**
 * Copyright year updates itself
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex w-full shrink-0 items-center justify-between border-t border-border px-4 py-6 md:px-6 font-sans">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        © {year} {config.author}. All rights reserved.
      </p>
      <SocialMediaButtons />
    </footer>
  );
}