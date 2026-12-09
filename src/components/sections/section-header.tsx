/**
 * Large centered section title that links to its own anchor
 */




// ---------------------------------
// Imports
// ---------------------------------

import { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { BoxReveal } from "../reveal-animations";




// ---------------------------------
// SectionHeader
// ---------------------------------

type SectionHeaderProps = {
  id: string;
  title: string | ReactNode;
  className?: string;  // Each section sets its own spacing below
};

/**
 * Scrolls away with the page (not sticky, so it never covers section content)
 */
export function SectionHeader({ id, title, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", className)}>
      <Link href={`#${id}`}>
        <BoxReveal width="100%">
          <h2 className="text-4xl text-center md:text-7xl font-bold text-foreground">
            {title}
          </h2>
        </BoxReveal>
      </Link>
    </div>
  );
}