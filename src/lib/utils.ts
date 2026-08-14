import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Bump this whenever a file under /public/images is replaced in place
// (same filename, new content) — forces browsers to fetch the new bytes
// instead of serving a stale cached copy of the old image.
export const ASSET_VERSION = "4";

export function withVersion(path: string) {
  return `${path}?v=${ASSET_VERSION}`;
}
