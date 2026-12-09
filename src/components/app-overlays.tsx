"use client";

/**
 * Full-page layers on every page (particle background, hidden easter eggs, custom cursor)
 */




// ---------------------------------
// Imports
// ---------------------------------

import Particles from "@/components/particles";
import EasterEggs from "@/components/easter-eggs";
import ElasticCursor from "@/components/ui/elastic-cursor";




// ---------------------------------
// AppOverlays
// ---------------------------------

export default function AppOverlays() {
  return (
    <>
      <Particles className="fixed inset-0 -z-10" quantity={100} />
      <EasterEggs />
      <ElasticCursor />
    </>
  );
}