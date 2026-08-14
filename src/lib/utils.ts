import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Bump this whenever a file under /public/images is replaced in place
// (same filename, new content) — forces browsers to fetch the new bytes
// instead of serving a stale cached copy of the old image.
export const ASSET_VERSION = "4";

// Keep in sync with next.config.ts's basePath. next/image only auto-prepends
// basePath to a clean local path — once we append our own "?v=" query string
// it treats the src as pre-formed and skips that step, so we have to add the
// prefix ourselves here or every image 404s under the GitHub Pages subpath.
const BASE_PATH = process.env.NODE_ENV === "production" ? "/Cafe-Website" : "";

export function withVersion(path: string) {
  return `${BASE_PATH}${path}?v=${ASSET_VERSION}`;
}
