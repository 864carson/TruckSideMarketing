// Renders the Carson Labs PNGs: logo and mark exports from their SVGs, and the
// app and web icons, drawn from mark/carsonlabs-mark-light.svg's geometry on a
// steel-blue plate (a light plate disappears at icon sizes).
// Run from anywhere: node kit/brand/build/build-carsonlabs-icons.mjs
// Needs Playwright with Chromium and ImageMagick (`convert`).
import { readFileSync, writeFileSync, mkdirSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'carson-labs');
const icons = join(root, 'icons');

const STEEL_BLUE = '#1E5A8A';
const DEEP_STEEL = '#17324D';
const TINT = '#DCEBF7';
const OFF_WHITE = '#F4F6F8';

// Pull the pieces out of the 64-unit mark so every icon shares its geometry,
// recolored for the steel-blue plate: Off-White letters, pale blue rule, deep steel rivets.
const mark = readFileSync(join(root, 'mark/carsonlabs-mark-light.svg'), 'utf8');
const rivets = mark.match(/<circle [^>]*\/>/g).join('').replace(/fill="#[0-9A-F]{6}"/g, `fill="${DEEP_STEEL}"`);
const glyph =
  mark.match(/<path [^>]*\/>/)[0].replace(/fill="#[0-9A-F]{6}"/, `fill="${OFF_WHITE}"`) +
  mark.match(/<rect x="18"[^>]*\/>/)[0].replace(/fill="#[0-9A-F]{6}"/, `fill="${TINT}"`);
const small = readFileSync(join(root, 'mark/carsonlabs-mark-small.svg'), 'utf8');

// The CL letters and rule span x 18..46 and y 17..47.1 in mark units; centre is (32, 32.05).
const content = (scale, withRivets) =>
  `<g transform="translate(32 32) scale(${scale}) translate(-32 -32.05)">${withRivets ? rivets : ''}${glyph}</g>`;

const svg = (body, { bg = STEEL_BLUE, rx = 0 } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">` +
  (bg ? `<rect width="64" height="64" rx="${rx}" fill="${bg}"/>` : '') +
  body +
  `</svg>`;

// The plate as a web icon: rounded corners, rivets where the mark has them.
const plate = svg(content(1, true), { rx: 10 });
// Full-bleed square: the plate with rivets pulled in so iOS/Play corner rounding never clips them.
const square = svg(content(0.84, true));
// Maskable and adaptive icons crop to a circle: letters and rule only, inside the safe zone.
const maskable = svg(content(0.78, false));
const adaptiveFg = svg(content(0.6, false), { bg: null });
const adaptiveBg = svg('');

const jobs = [
  ['icons/ios/AppIcon-1024.png', square, 1024],
  ['icons/android/play-store-512.png', square, 512],
  ['icons/web/apple-touch-icon.png', square, 180],
  ['icons/web/icon-maskable-512.png', maskable, 512],
  ['icons/web/icon-512.png', plate, 512],
  ['icons/web/icon-192.png', plate, 192],
  ['icons/web/favicon-32.png', small, 32],
];
const densities = { mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 };
for (const [name, px] of Object.entries(densities)) {
  jobs.push([`icons/android/mipmap-${name}/ic_launcher_foreground.png`, adaptiveFg, px]);
  jobs.push([`icons/android/mipmap-${name}/ic_launcher_background.png`, adaptiveBg, px]);
}
for (const size of [16, 32, 48]) jobs.push([`icons/web/.favicon-${size}.png`, small, size]);

// Logo and mark exports. The one-color black and white files never change, so they're left alone.
for (const name of ['light', 'dark', 'horizontal-light', 'horizontal-dark']) {
  const source = readFileSync(join(root, `logo/carsonlabs-logo-${name}.svg`), 'utf8');
  for (const w of [600, 1200, 2400]) jobs.push([`logo/carsonlabs-logo-${name}-${w}w.png`, source, w]);
}
for (const name of ['light', 'dark', 'small']) {
  const source = readFileSync(join(root, `mark/carsonlabs-mark-${name}.svg`), 'utf8');
  for (const w of [256, 512, 1024]) jobs.push([`mark/carsonlabs-mark-${name}-${w}.png`, source, w]);
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [out, source, width] of jobs) {
  const [, , , vw, vh] = source.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);
  const height = Math.round((width * vh) / vw);
  const sized = source.replace(/width="[\d.]+" height="[\d.]+"/, `width="${width}" height="${height}"`);
  await page.setViewportSize({ width, height });
  await page.setContent(`<html><body style="margin:0;background:transparent">${sized}</body></html>`);
  const file = join(root, out);
  mkdirSync(dirname(file), { recursive: true });
  await page.locator('svg').screenshot({ path: file, omitBackground: true });
}
await browser.close();

// App-store and touch icons must not carry an alpha channel.
for (const f of ['ios/AppIcon-1024.png', 'android/play-store-512.png', 'web/apple-touch-icon.png']) {
  const file = join(icons, f);
  execFileSync('convert', [file, '-background', STEEL_BLUE, '-alpha', 'remove', '-alpha', 'off', file]);
}
for (const name of Object.keys(densities)) {
  const file = join(icons, `android/mipmap-${name}/ic_launcher_background.png`);
  execFileSync('convert', [file, '-alpha', 'off', file]);
}
const icoParts = [16, 32, 48].map((s) => join(icons, `web/.favicon-${s}.png`));
execFileSync('convert', [...icoParts, join(icons, 'web/favicon.ico')]);
icoParts.forEach((f) => unlinkSync(f));

writeFileSync(
  join(icons, 'web/site.webmanifest'),
  JSON.stringify(
    {
      name: 'Carson Labs',
      short_name: 'Carson Labs',
      theme_color: STEEL_BLUE,
      background_color: OFF_WHITE,
      display: 'standalone',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ) + '\n',
);
console.log(`wrote ${jobs.length - 3} PNGs, favicon.ico and site.webmanifest`);
