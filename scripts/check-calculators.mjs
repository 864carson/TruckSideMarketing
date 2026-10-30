/**
 * Checks the calculators' math (src/lib/calculators/takeoff.ts) against the app's own
 * @truckside/takeoff package and takeoff costing, on random jobs. Needs the app repo checked
 * out next to this one, or its path in RIGHTHANDYMAN_DIR:
 *
 *   npm run test:calculators
 */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import * as site from '../src/lib/calculators/takeoff.ts';

const appDir = resolve(process.env.RIGHTHANDYMAN_DIR ?? '../RightHandyman');
if (!existsSync(resolve(appDir, 'packages/takeoff/index.js'))) {
  console.error(`No app repo at ${appDir}. Check out 864carson/RightHandyman there or set RIGHTHANDYMAN_DIR.`);
  process.exit(1);
}
const require = createRequire(import.meta.url);
const app = require(resolve(appDir, 'packages/takeoff/index.js'));
const appCosting = require(resolve(appDir, 'src/services/takeoffCosting.js'));
const appEstimate = require(resolve(appDir, 'src/services/estimateCalculations.js'));

let failures = 0;
const same = (label, a, b) => {
  if (Math.abs(a - b) > 1e-9) {
    failures++;
    if (failures <= 20) console.error(`${label}: site ${a}, app ${b}`);
  }
};

// Defaults and catalogs.
same('waste', site.DEFAULT_WASTE_FACTOR, app.DEFAULT_WASTE_FACTOR);
same('swell', site.DEFAULT_SOIL_SWELL_FACTOR, app.DEFAULT_SOIL_SWELL_FACTOR);
same('density', site.DEFAULT_AGGREGATE_DENSITY_TONS_PER_CU_YD, app.DEFAULT_AGGREGATE_DENSITY_TONS_PER_CU_YD);
same('overlap', site.DEFAULT_FABRIC_OVERLAP_IN, app.DEFAULT_FABRIC_OVERLAP_IN);
const keys = (o) => JSON.stringify(Object.keys(o).sort());
if (keys(site.PIPE_TYPES) !== keys(app.PIPE_TYPES)) (failures++, console.error('pipe types differ'));
if (keys(site.FABRIC_ROLL_SIZES) !== keys(app.FABRIC_ROLL_SIZES)) (failures++, console.error('fabric rolls differ'));
if (JSON.stringify([...site.BACKFILL_KEYS].sort()) !== keys(app.BACKFILL_TYPES ?? {})) (failures++, console.error('backfills differ'));
if (site.DEFAULT_BACKFILL !== app.DEFAULT_BACKFILL) (failures++, console.error('default backfill differs'));
for (const k of Object.keys(app.PIPE_TYPES)) same(`OD ${k}`, site.PIPE_TYPES[k].outsideDiameterIn, app.PIPE_TYPES[k].outsideDiameterIn);
for (const p of app.JOB_PRESETS) {
  const s = site.JOB_PRESETS.find((x) => x.key === p.key);
  if (!s || s.depth_in !== p.depth_in || s.width_in !== p.width_in || s.pipe_type !== p.pipe_type || s.backfill !== p.backfill) (failures++, console.error(`preset ${p.key} differs`));
}

// Random takeoffs, with and without a ground fall, and their costing.
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const rand = (max, dp = 1) => Math.round(Math.random() * max * 10 ** dp) / 10 ** dp;
const prices = { cost_per_foot_pipe: 1.37, cost_per_ton_gravel: 52, cost_per_roll_fabric: 118, cost_per_cu_yd_dump: 33.5 };
for (let i = 0; i < 5000; i++) {
  const input = {
    length_ft: rand(5000),
    depth_in: rand(120),
    width_in: rand(60),
    pipe_type: pick(Object.keys(app.PIPE_TYPES)),
    fabric_roll: pick(Object.keys(app.FABRIC_ROLL_SIZES)),
    ground_drop_per_10ft: Math.random() < 0.5 ? null : rand(4, 2),
    backfill: pick(site.BACKFILL_KEYS),
  };
  const a = app.calculateDrainageTakeoff(input);
  const s = site.calculateDrainageTakeoff(input);
  const tag = `#${i} ${JSON.stringify(input)}`;
  same(`${tag} pipe`, s.pipe.display.linearFeet, a.pipe.display.linearFeet);
  same(`${tag} tons`, s.aggregate.display.tons, a.aggregate.display.tons);
  same(`${tag} rolls`, s.fabric.display.rolls, a.fabric.display.rolls);
  same(`${tag} sqft`, s.fabric.display.squareFeet, a.fabric.display.squareFeet);
  same(`${tag} wrap`, s.fabric.display.wrapWidthFt, a.fabric.display.wrapWidthFt);
  same(`${tag} haul`, s.excavation.display.haulOffCuYd, a.excavation.display.haulOffCuYd);
  same(`${tag} volume`, s.trench.volumeCuYd, a.trench.volumeCuYd);
  if (a.trench.profile) {
    same(`${tag} discharge`, s.trench.profile.display.dischargeDepthIn, a.trench.profile.display.dischargeDepthIn);
    same(`${tag} added`, s.trench.profile.display.addedDepthIn, a.trench.profile.display.addedDepthIn);
  }
  const ac = appCosting.calculateMaterialCosts(a, { companyUnitCosts: prices });
  const sc = site.costTakeoff(s, { pipePerFoot: 1.37, gravelPerTon: 52, fabricPerRoll: 118, dumpPerCuYd: 33.5 });
  same(`${tag} material subtotal`, sc.subtotal, ac.subtotal);
}

// Slope classes and angle conversion.
for (let i = 0; i < 2000; i++) {
  const drop = rand(5, 2);
  if (site.classifySlope(drop) !== app.classifySlope(drop).status) (failures++, console.error(`slope class at ${drop}`));
  const pitch = rand(30, 2);
  same(`pitch ${pitch}`, site.pitchToDropPer10Ft(pitch), app.pitchToDropPer10Ft(pitch));
  same(`drop ${drop}`, site.dropPer10FtToPitch(drop), app.dropPer10FtToPitch(drop));
}

// Percent markup as an estimate line.
for (let i = 0; i < 2000; i++) {
  const cost = rand(20000, 2);
  const markup = rand(150, 1);
  const line = appEstimate.calculateLineItem({ quantity: 1, unitCost: cost, markupType: 'percent', markupValue: markup });
  const s = site.priceFromMarkup(cost, markup);
  same(`markup ${cost} ${markup} price`, s.price, line.price);
  if (line.price > 0) same(`markup ${cost} ${markup} margin`, s.marginPercent, line.marginPercent);
}

if (failures) {
  console.error(`${failures} difference(s) from the app's math.`);
  process.exit(1);
}
console.log("Calculators match the app's takeoff, slope, costing and markup math.");
