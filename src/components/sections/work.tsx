"use client";

/**
 * Work section
 * - Experience and Projects groups, each newest first
 * - Expandable cards (one per organization, several roles stacked on a timeline)
 * - Each card shows whatever photos and videos are in its folder, loaded the first time it opens
 */




// ---------------------------------
// Imports
// ---------------------------------

// React and animation
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";

// UI
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

// Content and assets
import work, { WorkGroup, WorkItem, WorkMedia, WorkRole } from "@/data/work";
import { useAssetFolder } from "@/hooks/use-asset-folder";
import { getPhotoAlt } from "@/lib/photos";
import type { AssetFile } from "@/app/api/assets/route";




// ---------------------------------
// Constants
// ---------------------------------

const GROUPS: { id: WorkGroup; label: string }[] = [
  { id: "experience", label: "Experience" },
  { id: "project", label: "Projects" }
];




// ---------------------------------
// WorkSection
// ---------------------------------

/**
 * Group label followed by that group's cards, for each group
 */
export default function WorkSection() {
  return (
    <SectionWrapper id="work" className="max-w-4xl mx-auto px-4 md:px-8 py-20 min-h-screen flex flex-col justify-center">
      <SectionHeader id="work" title="Work" className="mb-12" />

      <div className="flex flex-col gap-12">
        {GROUPS.map((group) => {
          const groupItems: WorkItem[] = [];
          for (const item of work) {
            if (item.group === group.id) {
              groupItems.push(item);
            }
          }

          return (
            <div key={group.id} className="flex flex-col gap-4">
              <GroupLabel label={group.label} />
              {/* .map returns one card per item (JSX can't hold a for-loop) */}
              {groupItems.map((item, itemIndex) => (
                <WorkCard key={item.id} item={item} index={itemIndex} />
              ))}
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}




// ---------------------------------
// GroupLabel
// ---------------------------------

// Small uppercase divider above each group (matches the Skills row labels)
function GroupLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-sans text-xs font-medium uppercase tracking-widest text-slate-600 dark:text-slate-300">
        {label}
      </span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}




// ---------------------------------
// WorkCard
// ---------------------------------

/**
 * Expandable card for one organization or project
 * - Header always shows every role title and the card's one quote
 * - Photo folder is only fetched the first time the card opens
 */
function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const discoveredFiles = useAssetFolder(`assets/work/${item.id}`, isOpen);

  const hasRoleTitles = item.roles.some((role) => (role.title !== undefined));
  const isMultiRole = (item.roles.length > 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      viewport={{ once: true, margin: "-40px" }}
    >
      <Card
        className={cn(
          "border-border bg-card font-sans transition-colors duration-200",
          isOpen && "border-primary/20 shadow-md",
          !isOpen && "hover:border-primary/10 hover:shadow-sm"
        )}
      >
        {/* Header (always visible, toggles the card) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
          aria-expanded={isOpen}
        >
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge variant="secondary" className="text-xs font-normal tracking-wide">
                    {item.category}
                  </Badge>
                </div>
                <div className="font-display text-lg tracking-tight leading-snug">
                  {item.name}
                </div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  {item.subtitle}
                </div>
              </div>

              <div className="flex flex-col items-end gap-3 shrink-0">
                <Badge variant="outline" className="font-mono text-xs font-normal whitespace-nowrap">
                  {item.date}
                </Badge>
                <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform duration-300", isOpen && "rotate-180")} />
              </div>
            </div>

            {hasRoleTitles && <RoleList roles={item.roles} />}

            <p className="text-sm font-medium text-foreground/80 italic leading-relaxed mt-1">
              &ldquo;{item.oneliner}&rdquo;
            </p>
          </CardHeader>
        </button>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
            >
              <CardContent className="pt-0">
                <div className="border-t border-border pt-5 space-y-6">
                  {isMultiRole && (
                    <div className="space-y-8">
                      {item.roles.map((role) => (
                        <RoleSection key={role.date} role={role} />
                      ))}
                    </div>
                  )}
                  {!isMultiRole && <RoleBody role={item.roles[0]} />}

                  {item.media && (item.media.length > 0) && <MediaList media={item.media} />}

                  {(discoveredFiles.length > 0) && (
                    <FolderMedia files={discoveredFiles} fallbackAlt={`${item.name} photo`} />
                  )}
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}




// ---------------------------------
// RoleList
// ---------------------------------

/**
 * Compact role titles in the card header (dots and dates only when there are several)
 */
function RoleList({ roles }: { roles: WorkRole[] }) {
  const isMultiRole = (roles.length > 1);

  return (
    <ul className="flex flex-col gap-1 mt-1 mb-2">
      {roles.map((role) => (
        <li key={role.date} className="flex items-baseline gap-2 text-sm">
          {isMultiRole && <span className="w-1.5 h-1.5 rounded-full shrink-0 translate-y-[-1px] bg-muted-foreground/60" />}
          <span className="text-foreground/90">{role.title}</span>
          {isMultiRole && <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">{role.date}</span>}
        </li>
      ))}
    </ul>
  );
}




// ---------------------------------
// RoleSection
// ---------------------------------

/**
 * One role inside an expanded multi-role card (timeline line and dot on the left)
 */
function RoleSection({ role }: { role: WorkRole }) {
  return (
    <div className="relative pl-5 border-l border-border">
      <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary/70 ring-4 ring-card" />

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
        <h3 className="text-base font-semibold tracking-tight">{role.title}</h3>
        <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">{role.date}</span>
      </div>

      <RoleBody role={role} />
    </div>
  );
}




// ---------------------------------
// RoleBody
// ---------------------------------

// Story paragraphs plus any media tied to this role
function RoleBody({ role }: { role: WorkRole }) {
  return (
    <div className="space-y-4">
      <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
        {role.story.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>{paragraph}</p>
        ))}
      </div>

      {role.media && (role.media.length > 0) && <MediaList media={role.media} />}
    </div>
  );
}




// ---------------------------------
// MediaList
// ---------------------------------

/**
 * Links on one wrapping row, embeds and photos stacked below them
 */
function MediaList({ media }: { media: WorkMedia[] }) {
  const links: WorkMedia[] = [];
  const embeds: WorkMedia[] = [];
  for (const entry of media) {
    if (entry.type === "link") {
      links.push(entry);
    }
    else {
      embeds.push(entry);
    }
  }

  return (
    <div className="space-y-4 pt-2">
      {(links.length > 0) && (
        <div className="flex flex-wrap gap-2">
          {links.map((entry, entryIndex) => (
            <MediaItem key={entryIndex} media={entry} />
          ))}
        </div>
      )}
      {embeds.map((entry, entryIndex) => (
        <MediaItem key={entryIndex} media={entry} />
      ))}
    </div>
  );
}




// ---------------------------------
// FolderMedia
// ---------------------------------

/**
 * Every photo and video found in the card's folder
 * - One photo fills the width, two or more sit in a 2-column grid
 */
function FolderMedia({ files, fallbackAlt }: { files: AssetFile[]; fallbackAlt: string }) {
  const images: AssetFile[] = [];
  const videos: AssetFile[] = [];
  for (const file of files) {
    if (file.kind === "image") {
      images.push(file);
    }
    else {
      videos.push(file);
    }
  }

  return (
    <div className="space-y-3 pt-2">
      {(images.length === 1) && (
        <div className="w-full rounded-xl overflow-hidden border border-border">
          <img src={images[0].src} alt={getPhotoAlt(images[0].name, fallbackAlt)} className="w-full object-cover" loading="lazy" />
        </div>
      )}
      {(images.length > 1) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {images.map((image) => (
            <div key={image.src} className="rounded-xl overflow-hidden border border-border">
              <img src={image.src} alt={getPhotoAlt(image.name, fallbackAlt)} className="w-full h-auto" loading="lazy" />
            </div>
          ))}
        </div>
      )}
      {videos.map((video) => (
        <div key={video.src} className="w-full rounded-xl overflow-hidden border border-border">
          <video src={video.src} controls className="w-full" style={{ maxHeight: "24rem" }} />
        </div>
      ))}
    </div>
  );
}




// ---------------------------------
// MediaItem
// ---------------------------------

/**
 * One media entry written into work.ts (YouTube, Google Slides, link, or photo)
 */
function MediaItem({ media }: { media: WorkMedia }) {
  if (media.type === "youtube") {
    let startParameter = "";
    if (media.timestamp) {
      startParameter = `?start=${media.timestamp}`;  // Seconds into the video
    }

    return (
      <div className="space-y-2">
        <div className="w-full aspect-video rounded-xl overflow-hidden border border-border">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${media.videoId}${startParameter}`}
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        {media.caption && <p className="text-xs text-muted-foreground/70 italic">{media.caption}</p>}
      </div>
    );
  }

  if (media.type === "google-slides") {
    return (
      <div className="space-y-2">
        <div className="w-full aspect-video rounded-xl overflow-hidden border border-border">
          <iframe
            src={`https://docs.google.com/presentation/d/${media.slideId}/embed?start=false&loop=false`}
            title="Google Slides presentation"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        {media.caption && <p className="text-xs text-muted-foreground/70 italic">{media.caption}</p>}
      </div>
    );
  }

  if (media.type === "link") {
    return (
      <Link href={media.url} target="_blank" rel="noopener noreferrer">
        <Badge
          variant="outline"
          className="gap-1.5 text-xs font-normal cursor-pointer hover:bg-primary/10 hover:border-primary/40 hover:text-primary transition-all duration-200 py-1.5 px-3"
        >
          <ExternalLink className="w-3 h-3 shrink-0" />
          {media.label}
        </Badge>
      </Link>
    );
  }

  // Single photo
  return (
    <div className="space-y-1.5">
      <div className="w-full rounded-xl overflow-hidden border border-border">
        {/* ?? falls back to an empty alt (decorative) when none is given */}
        <img src={media.src} alt={media.alt ?? ""} className="w-full object-cover" />
      </div>
      {media.caption && <p className="text-xs text-muted-foreground/70 italic">{media.caption}</p>}
    </div>
  );
}