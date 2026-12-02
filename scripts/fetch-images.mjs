#!/usr/bin/env node
/**
 * One-off image setup for the LuckBel site.
 *
 * - Reads PIXABAY_API_KEY from the environment (never stored in the project).
 * - Downloads a small, curated set of Pixabay photos into public/images/.
 * - Writes public/images/manifest.json (used by the site) and CREDITS.md.
 * - Skips any image that already exists, so re-running costs no API requests.
 *   Use `npm run images:force` to download everything again.
 * - If the key is missing or the API fails, it falls back to neutral
 *   picsum.photos placeholders and says so.
 *
 * The site itself never calls Pixabay and never hotlinks: it only serves the
 * local files listed in the manifest.
 *
 * To swap a photo: change `pixabayId` below (pick one on pixabay.com, the id
 * is the number at the end of the page URL), delete the old file, re-run.
 * To use your own real photo: drop it into public/images/ with the same file
 * name and set `placeholder: false` for it in manifest.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images");
const manifestPath = join(outDir, "manifest.json");
const creditsPath = join(root, "CREDITS.md");
const force = process.argv.includes("--force");

/**
 * Curated slots. Each was chosen by searching once for the given query and
 * picking the most suitable result (no logos/livery in focus, no people,
 * horizontal, calm light). `size` decides which Pixabay rendition we keep:
 * "large"/"medium" = Pixabay's 1280px rendition (next/image serves smaller sizes), "small" = 640px.
 */
const SLOTS = [
  {
    key: "hero",
    file: "hero-airport-apron.jpg",
    pixabayId: 7359232,
    query: "airplane tarmac",
    size: "large",
    alt: "Wide-body aircraft lined up on a sunlit airport apron",
  },
  {
    key: "airImport",
    file: "air-import-cargo-loading.jpg",
    pixabayId: 352730,
    query: "airplane cargo loading",
    size: "medium",
    alt: "Air cargo container being loaded from a lift platform into an aircraft's cargo door",
  },
  {
    key: "airExport",
    file: "air-export-cargo-pallets.jpg",
    pixabayId: 17666,
    query: "air freight container",
    size: "large",
    alt: "Wrapped air-freight pallets on dollies waiting on the apron at an airport cargo terminal",
  },
  {
    key: "servicesBanner",
    file: "port-container-cranes.jpg",
    pixabayId: 7921948,
    query: "container crane port",
    size: "large",
    alt: "Container cranes at a port quayside against a blue sky",
  },
  {
    key: "aboutBanner",
    file: "warehouse-racking.jpg",
    pixabayId: 408222,
    query: "warehouse forklift pallets",
    size: "large",
    alt: "Inside a warehouse with high shelving and goods packed for shipment",
  },
  {
    key: "seaFreight",
    file: "sea-freight-container-ship.jpg",
    pixabayId: 6631117,
    query: "container port",
    size: "medium",
    alt: "Container ship loaded with stacked containers sailing in open water",
  },
  {
    key: "warehouse",
    file: "warehouse-aerial.jpg",
    pixabayId: 4408573,
    query: "warehouse logistics",
    size: "medium",
    alt: "Aerial view of a distribution warehouse with trailers at the loading bays",
  },
];

const key = process.env.PIXABAY_API_KEY;
mkdirSync(outDir, { recursive: true });

const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
const manifest = {};
let requests = 0;
let usedFallback = false;

function jpegSize(buf) {
  // Minimal JPEG dimension reader (SOF0/1/2 markers).
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xc2) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return { width: 0, height: 0 };
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status})`);
  return Buffer.from(await res.arrayBuffer());
}

for (const slot of SLOTS) {
  const target = join(outDir, slot.file);
  const prev = previous[slot.key];
  const isFallback = prev && prev.source !== "Pixabay";
  // Keep what we have, unless it is a fallback and a key is now available.
  if (!force && existsSync(target) && prev && !(isFallback && key)) {
    manifest[slot.key] = prev;
    console.log(`= ${slot.file} already present, skipped`);
    continue;
  }

  let entry;
  try {
    if (!key) throw new Error("PIXABAY_API_KEY is not set");
    requests++;
    const res = await fetch(`https://pixabay.com/api/?key=${key}&id=${slot.pixabayId}`);
    if (!res.ok) throw new Error(`Pixabay API responded ${res.status}`);
    const data = await res.json();
    const hit = data.hits?.[0];
    if (!hit) throw new Error(`Pixabay image ${slot.pixabayId} not found`);
    // largeImageURL is max 1280px wide; webformatURL is max 640px.
    const url = slot.size === "small" ? hit.webformatURL : hit.largeImageURL;
    const buf = await download(url);
    writeFileSync(target, buf);
    entry = {
      src: `/images/${slot.file}`,
      alt: slot.alt,
      ...jpegSize(buf),
      placeholder: true,
      source: "Pixabay",
      pixabayId: hit.id,
      pageUrl: hit.pageURL,
      author: hit.user,
      query: slot.query,
    };
    console.log(`+ ${slot.file} (Pixabay ${hit.id})`);
  } catch (err) {
    usedFallback = true;
    console.warn(`! ${slot.file}: ${err.message}. Using picsum.photos fallback.`);
    const [w, h] = slot.size === "large" ? [1280, 800] : [960, 640];
    const buf = await download(`https://picsum.photos/seed/luckbel-${slot.key}/${w}/${h}.jpg`);
    writeFileSync(target, buf);
    entry = {
      src: `/images/${slot.file}`,
      alt: slot.alt,
      width: w,
      height: h,
      placeholder: true,
      source: "picsum.photos (neutral fallback)",
      pageUrl: `https://picsum.photos/seed/luckbel-${slot.key}/${w}/${h}`,
      author: "Lorem Picsum",
      query: slot.query,
    };
  }
  manifest[slot.key] = entry;
}

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

const rows = Object.entries(manifest)
  .map(([k, m]) => `| \`${k}\` | \`public${m.src}\` | ${m.source} | [${m.author}](${m.pageUrl}) | ${m.placeholder ? "**Placeholder, replace**" : "Final"} |`)
  .join("\n");

writeFileSync(
  creditsPath,
  `# Image credits

All photos below are **temporary placeholders** downloaded by \`scripts/fetch-images.mjs\`.
They are not LuckBel's own photography and must not be presented as LuckBel's
staff, aircraft, warehouses or premises. Replace each with real photos before launch.

| Slot | File | Source | Author / page | Status |
| --- | --- | --- | --- | --- |
${rows}

Pixabay images are used under the [Pixabay Content License](https://pixabay.com/service/license-summary/).
`
);

console.log(`\nDone. ${requests} Pixabay API request(s). Manifest: public/images/manifest.json`);
if (usedFallback) console.log("Note: some images used the picsum.photos fallback (see warnings above).");

