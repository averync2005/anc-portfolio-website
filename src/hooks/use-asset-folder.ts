"use client";

/**
 * Hook that loads the photos and videos in one public/ folder through /api/assets
 */




// ---------------------------------
// Imports
// ---------------------------------

import { useEffect, useRef, useState } from "react";
import type { AssetFile } from "@/app/api/assets/route";




// ---------------------------------
// useAssetFolder
// ---------------------------------

/**
 * Fetches a folder's file list once, the first time `enabled` is true
 * - Lets work cards wait until they're opened before loading photos
 * - Returns an empty list until the request finishes (or if it fails)
 */
export function useAssetFolder(folder: string, enabled: boolean = true) {
  const [files, setFiles] = useState<AssetFile[]>([]);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!enabled || hasFetched.current) {
      return;
    }
    hasFetched.current = true;

    async function loadFiles() {
      try {
        const response = await fetch(`/api/assets?folder=${encodeURIComponent(folder)}`);
        const data = await response.json();
        setFiles(data.files ?? []);  // ?? uses an empty list if the response has no files
      }
      catch {
        setFiles([]);  // Folder just shows no photos
      }
    }

    loadFiles();
  }, [folder, enabled]);

  return files;
}