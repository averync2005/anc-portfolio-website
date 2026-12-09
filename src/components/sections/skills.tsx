"use client";

/**
 * Skills section (skill chips grouped into labeled rows)
 * - A chip can list specific tools after its label (ex. "CAD" then "SolidWorks, Fusion 360")
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and animation
import { useState } from "react";
import { motion } from "framer-motion";

// Content
import { SKILL_CATEGORIES, Skill } from "@/data/constants";

// Components
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";




// ---------------------------------
// isDarkColor
// ---------------------------------

/**
 * True for colors too dark (or plain white) to use as a lettered icon background
 * - Brightness uses the standard luminance weights (0 to 255)
 */
function isDarkColor(hex: string) {
  const red = parseInt(hex.slice(1, 3), 16);
  const green = parseInt(hex.slice(3, 5), 16);
  const blue = parseInt(hex.slice(5, 7), 16);
  const brightness = (0.299 * red) + (0.587 * green) + (0.114 * blue);

  return ((brightness < 40) || (hex === "#ffffff"));
}




// ---------------------------------
// SkillIcon
// ---------------------------------

/**
 * Logo, or a lettered square when there's no logo or it fails to load
 */
function SkillIcon({ skill }: { skill: Skill }) {
  const [hasFailed, setHasFailed] = useState(false);

  if (!skill.icon || hasFailed) {
    let letterBackground = skill.color;
    if (isDarkColor(skill.color)) {
      letterBackground = "#555555";
    }

    return (
      <span
        className="w-4 h-4 rounded-sm text-[9px] font-bold flex items-center justify-center text-white shrink-0"
        style={{ backgroundColor: letterBackground }}
      >
        {skill.label[0]}
      </span>
    );
  }

  return (
    <span className="w-4 h-4 shrink-0 flex items-center justify-center rounded-sm overflow-hidden bg-black/5 dark:bg-white/10">
      <img
        src={skill.icon}
        alt=""
        width={14}
        height={14}
        className="object-contain"
        loading="lazy"
        onError={() => setHasFailed(true)}
      />
    </span>
  );
}




// ---------------------------------
// SkillsSection
// ---------------------------------

/**
 * One row per category, each row fading up as it scrolls into view
 */
export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="max-w-5xl mx-auto px-4 md:px-8 py-24 min-h-screen flex flex-col justify-center">
      <SectionHeader id="skills" title="Skills" className="mb-14" />

      <div className="space-y-7 font-sans">
        {/* One row per category (.map returns the JSX for each one) */}
        {SKILL_CATEGORIES.map((category, categoryIndex) => (
          <motion.div
            key={category.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: categoryIndex * 0.07 }}
            className="grid grid-cols-[110px_1fr] md:grid-cols-[180px_1fr] gap-4 items-start"
          >
            <span className="text-xs font-medium uppercase tracking-widest text-slate-600 dark:text-slate-300 pt-2.5">
              {category.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <div
                  key={skill.label}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors duration-200 cursor-default"
                >
                  <SkillIcon skill={skill} />
                  <span className="text-sm text-slate-600 dark:text-slate-300">{skill.label}</span>
                  {skill.details && (
                    <span className="text-xs text-muted-foreground">{skill.details}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}