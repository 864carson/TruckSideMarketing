// Renders the Carson Labs app and web icons from mark/carsonlabs-mark-light.svg.
// Run from anywhere: node kit/brand/build/build-carsonlabs-icons.mjs
// Needs Playwright with Chromium and ImageMagick (`convert`) for favicon.ico.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'carson-labs');
const icons = join(root, 'icons');

const SLATE = '#1C242B';
const NIGHT = '#121826';

// Pull the pieces out of the 64-unit mark so every icon shares its geometry.
const mark = readFileSync(join(root, 'mark/carsonlabs-mark-light.svg'), 'utf8');
const rivets = mark.match(/<circle [^>]*\/>/g).join('');
const glyph = mark.match(/<path [^>]*\/>/)[0] + mark.match(/<rect x=[^>]*\/>/)[0];
const small = readFileSync(join(root, 'mark/carsonlabs-mark-small.svg'), 'utf8');

// The CL letters and rule span x 18..46 and y 17..47.1 in mark units; centre is (32, 32.05).
const content = (scale, withRivets) =>
  `<g transform="translate(32 32) scale(${scale}) translate(-32 -32.05)">${withRivets ? rivets : ''}${glyph}</g>`;

const svg = (body, { bg = SLATE, rx = 0 } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">` +
  (bg ? `<rect width="64" height="64" rx="${rx}" fill="${bg}"/>` : '') +
  body +
  `</svg>`;

// Full-bleed square: the plate with rivets pulled in so iOS/Play corner rounding never clips them.
const square = svg(content(0.84, true));
// Maskable and adaptive icons crop to a circle: letters and rule only, inside the safe zone.
const maskable = svg(content(0.78, false));
const adaptiveFg = svg(content(0.6, false), { bg: null });
const adaptiveBg = svg('');

const jobs = [
  ['ios/AppIcon-1024.png', square, 1024],
  ['android/play-store-512.png', square, 512],
  ['web/icon-maskable-512.png', maskable, 512],
  ['web/icon-192.png', mark, 192],
  ['web/favicon-32.png', small, 32],
];
const densities = { mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 };
for (const [name, px] of Object.entries(densities)) {
  jobs.push([`android/mipmap-${name}/ic_launcher_foreground.png`, adaptiveFg, px]);
  jobs.push([`android/mipmap-${name}/ic_launcher_background.png`, adaptiveBg, px]);
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [out, source, px] of jobs) {
  const sized = source.replace(/width="[\d.]+" height="[\d.]+"/, `width="${px}" height="${px}"`);
  await page.setViewportSize({ width: px, height: px });
  await page.setContent(`<html><body style="margin:0;background:transparent">${sized}</body></html>`);
  const file = join(icons, out);
  mkdirSync(dirname(file), { recursive: true });
  await page.locator('svg').screenshot({ path: file, omitBackground: true });
}
await browser.close();

// App-store icons must not carry an alpha channel.
for (const f of ['ios/AppIcon-1024.png', 'android/play-store-512.png']) {
  const file = join(icons, f);
  execFileSync('convert', [file, '-background', SLATE, '-alpha', 'remove', '-alpha', 'off', file]);
}
for (const name of Object.keys(densities)) {
  const file = join(icons, `android/mipmap-${name}/ic_launcher_background.png`);
  execFileSync('convert', [file, '-alpha', 'off', file]);
}

writeFileSync(
  join(icons, 'web/site.webmanifest'),
  JSON.stringify(
    {
      name: 'Carson Labs',
      short_name: 'Carson Labs',
      theme_color: SLATE,
      background_color: NIGHT,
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
console.log(`wrote ${jobs.length} icons and site.webmanifest`);
