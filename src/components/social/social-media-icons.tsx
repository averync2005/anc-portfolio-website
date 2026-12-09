"use client";

/**
 * Footer social buttons (only links set in config.social are shown)
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and animation
import React, { useRef } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";

// Icons and UI
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";
import { Button } from "../ui/button";

// Content
import { config } from "@/data/config";




// ---------------------------------
// Constants
// ---------------------------------

const SOCIAL_BUTTONS = [
  { name: "GitHub", href: config.social.github, icon: <SiGithub size={24} color="#fff" /> },
  { name: "LinkedIn", href: config.social.linkedin, icon: <SiLinkedin size={24} color="#fff" /> },
  { name: "X", href: config.social.twitter, icon: <SiX size={24} color="#fff" /> },
  { name: "Instagram", href: config.social.instagram, icon: <SiInstagram size={24} color="#fff" /> }
];




// ---------------------------------
// SocialMediaButtons
// ---------------------------------

/**
 * Buttons appear once the footer first scrolls into view
 */
export default function SocialMediaButtons() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(containerRef, { once: true });

  const activeButtons = [];
  for (const button of SOCIAL_BUTTONS) {
    if (button.href) {
      activeButtons.push({ name: button.name, href: button.href, icon: button.icon });
    }
  }

  return (
    <div ref={containerRef} className="z-10">
      {/* .map returns one icon button per link (JSX can't hold a for-loop) */}
      {isVisible && activeButtons.map((button) => (
        <Link href={button.href} key={button.name} target="_blank" aria-label={button.name}>
          <Button variant="ghost">{button.icon}</Button>
        </Link>
      ))}
    </div>
  );
}