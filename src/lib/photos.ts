/**
 * Photo helpers shared by the About section and work cards
 */




// ---------------------------------
// Constants
// ---------------------------------

// Filenames that come straight off a camera or phone (no useful description in them)
const CAMERA_NAME_PATTERN = /^(img|pxl|dsc|dcim|photo|image|screenshot)[\s_-]?\d|^[0-9a-f]{8}-[0-9a-f]{4}-|^\d+$/i;

// Number at the start of a filename that only sets the display order ("2 LUSI club fair.jpg")
const ORDER_PREFIX_PATTERN = /^\d+[\s._-]+/;




// ---------------------------------
// getPhotoAlt
// ---------------------------------

/**
 * Alt text for a photo, taken from its filename
 * - Descriptive names read as-is ("2 LUSI club fair.jpg" -> "LUSI club fair")
 * - Camera-style names like IMG_3980.jpg get the fallback instead (ex. "DNV photo")
 */
export function getPhotoAlt(fileName: string, fallback: string) {
  const baseName = fileName.replace(/\.[^.]+$/, "");  // Dropping the extension
  if (CAMERA_NAME_PATTERN.test(baseName)) {
    return fallback;
  }

  const readableName = baseName.replace(ORDER_PREFIX_PATTERN, "").replace(/[_-]+/g, " ").trim();
  if (!/[a-z]/i.test(readableName)) {
    return fallback;
  }

  return readableName;
}