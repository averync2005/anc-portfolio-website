"use client";

/**
 * Home page (the whole site is this one scrolling page)
 */




// ---------------------------------
// Imports
// ---------------------------------

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import HeroSection from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import SkillsSection from "@/components/sections/skills";
import WorkSection from "@/components/sections/work";
import ContactSection from "@/components/sections/contact";




// ---------------------------------
// MainPage
// ---------------------------------

/**
 * Sections in scroll order
 */
export default function MainPage() {
  return (
    <SmoothScroll>
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <WorkSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}