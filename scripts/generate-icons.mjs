/**
 * Generates the raster app icons from `src/app/icon.svg` using the locally
 * installed browser (same lookup order as scripts/qa.mjs).
 *
 * Outputs:
 * - src/app/favicon.ico (16, 32 and 48 px PNG entries)
 * - src/app/apple-icon.png (180 px, full-bleed square)
 * - public/icon-192.png and public/icon-512.png (manifest icons, maskable-safe)
 *
 * Usage: node scripts/generate-icons.mjs
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import puppeteer from "puppeteer-core";

const root = process.cwd();
const browserCandidates = [
  process.env.CHROME_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const executablePath = browserCandidates.find((candidate) => fs.existsSync(candidate));
if (!executablePath) {
  console.error("No Chromium browser found. Set CHROME_PATH.");
  process.exit(2);
}

const roundedSvg = fs.readFileSync(path.join(root, "src/app/icon.svg"), "utf8");
const squareSvg = roundedSvg.replace('rx="14"', 'rx="0"');

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--no-first-run"],
});

async function renderPng(svg, size) {
  const page = await browser.newPage();
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await page.setContent(
    `<!doctype html><html><head><style>html,body{margin:0;padding:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style></head><body>${svg}</body></html>`,
    { waitUntil: "load" },
  );
  const buffer = await page.screenshot({
    type: "png",
    omitBackground: true,
    clip: { x: 0, y: 0, width: size, height: size },
  });
  await page.close();
  return buffer;
}

function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  const directory = Buffer.alloc(entries.length * 16);
  let offset = header.length + directory.length;
  const data = [];

  entries.forEach(({ size, buffer }, index) => {
    const entry = directory.subarray(index * 16, index * 16 + 16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += buffer.length;
    data.push(buffer);
  });

  return Buffer.concat([header, directory, ...data]);
}

const faviconEntries = [];
for (const size of [16, 32, 48]) {
  faviconEntries.push({ size, buffer: await renderPng(roundedSvg, size) });
}
fs.writeFileSync(path.join(root, "src/app/favicon.ico"), buildIco(faviconEntries));

fs.writeFileSync(
  path.join(root, "src/app/apple-icon.png"),
  await renderPng(squareSvg, 180),
);
fs.writeFileSync(path.join(root, "public/icon-192.png"), await renderPng(squareSvg, 192));
fs.writeFileSync(path.join(root, "public/icon-512.png"), await renderPng(squareSvg, 512));

await browser.close();
console.log("Generated favicon.ico, apple-icon.png, icon-192.png and icon-512.png.");
