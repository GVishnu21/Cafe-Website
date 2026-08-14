// Generates warm, on-brand SVG placeholder art for /public/images.
// Run: node scripts/generate-placeholders.mjs
// Swap any file here for a real photo with the SAME filename — layout/crop is already tuned for it.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public", "images");
mkdirSync(outDir, { recursive: true });

const PALETTES = [
  ["#1F2E52", "#14213D"],
  ["#3C4C70", "#1F2E52"],
  ["#B8935B", "#96753F"],
  ["#14213D", "#0E1626"],
  ["#96753F", "#6E5A34"],
];

const ICONS = {
  cup: `<path d="M-30,-10 h60 v20 a30,30 0 0 1 -60,0 Z" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>
        <path d="M30,-6 q16,0 16,12 q0,12 -16,10" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>
        <path d="M-16,-22 q4,-8 0,-14 M0,-22 q4,-8 0,-14 M16,-22 q4,-8 0,-14" fill="none" stroke="white" stroke-opacity="0.35" stroke-width="2.5"/>`,
  bean: `<ellipse cx="0" cy="0" rx="26" ry="38" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3" transform="rotate(20)"/>
         <path d="M0,-36 q10,18 0,72" fill="none" stroke="white" stroke-opacity="0.4" stroke-width="3" transform="rotate(20)"/>`,
  pastry: `<path d="M-32,10 Q-20,-24 0,-8 Q20,-24 32,10 Q0,26 -32,10 Z" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>`,
  leaf: `<path d="M0,-32 C24,-24 24,24 0,34 C-24,24 -24,-24 0,-32 Z" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>
         <line x1="0" y1="-28" x2="0" y2="30" stroke="white" stroke-opacity="0.35" stroke-width="2.5"/>`,
  camera: `<rect x="-30" y="-18" width="60" height="42" rx="6" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>
           <circle cx="0" cy="4" r="14" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>
           <rect x="-10" y="-28" width="20" height="10" rx="2" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>`,
  portrait: `<circle cx="0" cy="-14" r="18" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>
             <path d="M-30,34 Q0,4 30,34" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="3"/>`,
};

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function svg({ w, h, palette, icon, label }) {
  const [c1, c2] = palette;
  const safeLabel = escapeXml(label);
  const id = Math.random().toString(36).slice(2, 8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <pattern id="p${id}" width="42" height="42" patternUnits="userSpaceOnUse">
      <circle cx="21" cy="21" r="1.2" fill="white" fill-opacity="0.06"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g${id})"/>
  <rect width="${w}" height="${h}" fill="url(#p${id})"/>
  ${
    icon
      ? `<g transform="translate(${w / 2},${h / 2 - (label ? 10 : 0)}) scale(${Math.min(w, h) / 220})">
    ${ICONS[icon] ?? ICONS.cup}
  </g>`
      : ""
  }
  <text x="${w / 2}" y="${h - 22}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.max(11, Math.min(w, h) * 0.02)}" fill="white" fill-opacity="0.38" letter-spacing="0.5">${safeLabel}</text>
</svg>`;
}

const images = [
  {
    name: "hero-bg",
    w: 1920,
    h: 1080,
    icon: null,
    label: "PLACEHOLDER — Hero: wide shot of espresso bar & cafe interior",
  },
  {
    name: "about-1",
    w: 800,
    h: 1000,
    icon: "pastry",
    label: "PLACEHOLDER — signature dish plating",
  },
  { name: "about-2", w: 800, h: 1000, icon: "pastry", label: "PLACEHOLDER — pastry display case" },
  { name: "about-3", w: 800, h: 1000, icon: "leaf", label: "PLACEHOLDER — cafe seating area" },
  { name: "about-4", w: 800, h: 1000, icon: "portrait", label: "PLACEHOLDER — founder portrait" },
  { name: "gallery-1", w: 800, h: 800, icon: "pastry", label: "PLACEHOLDER — Garlic Knots" },
  {
    name: "gallery-2",
    w: 800,
    h: 800,
    icon: "pastry",
    label: "PLACEHOLDER — Chicken Barbecue Pizza",
  },
  { name: "gallery-3", w: 800, h: 800, icon: "pastry", label: "PLACEHOLDER — Sizzling Brownie" },
  { name: "gallery-4", w: 800, h: 800, icon: "pastry", label: "PLACEHOLDER — Pepperoni Pizza" },
  {
    name: "gallery-5",
    w: 800,
    h: 800,
    icon: "pastry",
    label: "PLACEHOLDER — Teriyaki Fried Rice",
  },
  {
    name: "gallery-6",
    w: 800,
    h: 800,
    icon: "cup",
    label: "PLACEHOLDER — Chocolate Milkshake",
  },
  {
    name: "gallery-7",
    w: 800,
    h: 800,
    icon: "pastry",
    label: "PLACEHOLDER — White Sauce Pasta",
  },
  {
    name: "gallery-8",
    w: 800,
    h: 800,
    icon: "pastry",
    label: "PLACEHOLDER — Chicken Biryani",
  },
  { name: "testimonial-1", w: 200, h: 200, icon: "portrait", label: "" },
  { name: "testimonial-2", w: 200, h: 200, icon: "portrait", label: "" },
  { name: "testimonial-3", w: 200, h: 200, icon: "portrait", label: "" },
  { name: "og-image", w: 1200, h: 630, icon: "cup", label: "PLACEHOLDER — social share image" },
];

images.forEach((img, i) => {
  const palette = PALETTES[i % PALETTES.length];
  const markup = svg({ ...img, palette });
  writeFileSync(join(outDir, `${img.name}.svg`), markup, "utf8");
});

console.log(`Generated ${images.length} placeholder images in ${outDir}`);
