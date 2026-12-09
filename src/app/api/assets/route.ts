/**
 * Asset folder listing API (GET /api/assets?folder=assets/work/dnv)
 * - Returns every photo and video in a folder under public/, sorted by filename
 * - Lets each card and the About section show whatever is in its folder (no code changes when photos are added or removed)
 * - Unsupported files (.heic, .gitkeep, documents) are skipped
 */




// ---------------------------------
// Imports
// ---------------------------------

// Next
import { NextRequest, NextResponse } from "next/server";

// File system
import fs from "fs";
import path from "path";




// ---------------------------------
// Constants
// ---------------------------------

// Formats every browser can show (HEIC left out since only Safari shows it)
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".gif", ".webp", ".avif", ".svg"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov"]);




// ---------------------------------
// Types
// ---------------------------------

export type AssetFile = {
  src: string;  // Public URL (ex. /assets/work/dnv/office.jpg)
  name: string;  // Filename with extension
  kind: "image" | "video";
};




// ---------------------------------
// getAssetKind
// ---------------------------------

/**
 * Image, video, or null for a file the site can't show
 */
function getAssetKind(fileName: string): "image" | "video" | null {
  const extension = path.extname(fileName).toLowerCase();

  if (IMAGE_EXTENSIONS.has(extension)) {
    return "image";
  }
  if (VIDEO_EXTENSIONS.has(extension)) {
    return "video";
  }

  return null;
}




// ---------------------------------
// GET
// ---------------------------------

/**
 * Lists a folder's photos and videos
 * - Missing or unreadable folders return an empty list (cards just show no photos)
 * - Folder path is cleaned so requests can't read outside public/
 */
export async function GET(request: NextRequest) {
  const folder = request.nextUrl.searchParams.get("folder");
  if (!folder) {
    return NextResponse.json({ files: [] });
  }

  // Stripping leading ../ segments (keeps reads inside public/)
  const safeFolder = path.normalize(folder).replace(/^(\.\.[\\/])+/, "");
  const absoluteFolder = path.join(process.cwd(), "public", safeFolder);
  const urlFolder = safeFolder.replace(/\\/g, "/");  // Windows backslashes to URL slashes

  try {
    if (!fs.existsSync(absoluteFolder) || !fs.statSync(absoluteFolder).isDirectory()) {
      return NextResponse.json({ files: [] });
    }

    const fileNames = fs.readdirSync(absoluteFolder);
    fileNames.sort((first, second) => first.localeCompare(second, undefined, { sensitivity: "base" }));  // Case-insensitive A to Z

    const files: AssetFile[] = [];
    for (const fileName of fileNames) {
      const kind = getAssetKind(fileName);
      if (kind !== null) {
        files.push({ src: `/${urlFolder}/${fileName}`, name: fileName, kind: kind });
      }
    }

    return NextResponse.json({ files });
  }
  catch {
    return NextResponse.json({ files: [] });
  }
}