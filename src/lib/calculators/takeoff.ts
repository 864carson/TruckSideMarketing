/**
 * The drainage takeoff, slope and material-costing math, ported from the app so the
 * calculators give the same numbers the TruckSide estimator does:
 *
 *   - packages/takeoff/src/defaults.js, drainageTakeoff.js and slope.js (@truckside/takeoff)
 *   - src/services/takeoffCosting.js (raw quantity basis, the app's default)
 *   - src/services/estimateCalculations.js (calculateLineItem: percent markup)
 *
 * Keep it in step with those files (RightHandyman repo). `npm run test:calculators`
 * checks it against them when the app repo is checked out next to this one.
 * Only the pieces the public calculators use are here; the sensor and filter code isn't.
 */

// ---- Defaults (packages/takeoff/src/defaults.js) ----------------------------

export const DEFAULT_WASTE_FACTOR = 0.1;
export const DEFAULT_SOIL_SWELL_FACTOR = 0.25;
/** #57 stone, loose, in tons per cubic yard. */
export const DEFAULT_AGGREGATE_DENSITY_TONS_PER_CU_YD = 1.35;
export const DEFAULT_FABRIC_OVERLAP_IN = 12;

export type PipeKey =
  | 'CORRUGATED_4_SOLID'
  | 'CORRUGATED_4_PERFORATED'
  | 'CORRUGATED_4_PERF_SOCK'
  | 'PVC_4_SD_SOLID'
  | 'PVC_4_SD_PERFORATED'
  | 'PVC_4_SCH40_DWV'
  | 'CORRUGATED_6_SOLID'
  | 'PVC_6_SDR'
  | 'DRAINAGE_8_HEAVY';

/** Outside diameters, used only to take the pipe's own volume out of the stone. */
export const PIPE_TYPES: Record<PipeKey, { nominalDiameterIn: number; outsideDiameterIn: number }> = {
  CORRUGATED_4_SOLID: { nominalDiameterIn: 4, outsideDiameterIn: 4.7 },
  CORRUGATED_4_PERFORATED: { nominalDiameterIn: 4, outsideDiameterIn: 4.7 },
  CORRUGATED_4_PERF_SOCK: { nominalDiameterIn: 4, outsideDiameterIn: 4.9 },
  PVC_4_SD_SOLID: { nominalDiameterIn: 4, outsideDiameterIn: 4.215 },
  PVC_4_SD_PERFORATED: { nominalDiameterIn: 4, outsideDiameterIn: 4.215 },
  PVC_4_SCH40_DWV: { nominalDiameterIn: 4, outsideDiameterIn: 4.5 },
  CORRUGATED_6_SOLID: { nominalDiameterIn: 6, outsideDiameterIn: 6.9 },
  PVC_6_SDR: { nominalDiameterIn: 6, outsideDiameterIn: 6.275 },
  DRAINAGE_8_HEAVY: { nominalDiameterIn: 8, outsideDiameterIn: 9.4 },
};

export const PIPE_KEYS = Object.keys(PIPE_TYPES) as PipeKey[];

export type FabricRollKey = '3x50' | '4x100' | '4x300' | '6x300' | '12.5x360';

export const FABRIC_ROLL_SIZES: Record<FabricRollKey, { widthFt: number; lengthFt: number }> = {
  '3x50': { widthFt: 3, lengthFt: 50 },
  '4x100': { widthFt: 4, lengthFt: 100 },
  '4x300': { widthFt: 4, lengthFt: 300 },
  '6x300': { widthFt: 6, lengthFt: 300 },
  '12.5x360': { widthFt: 12.5, lengthFt: 360 },
};

export const DEFAULT_FABRIC_ROLL: FabricRollKey = '4x300';

/**
 * What goes back around the pipe: stone wrapped in fabric (a French or curtain drain), or the
 * dug soil (a solid line to a catch basin, a downspout extension), which needs no stone or
 * fabric and leaves only the soil the pipe takes up to haul off.
 */
export type BackfillKey = 'stone' | 'soil';
export const BACKFILL_KEYS: BackfillKey[] = ['stone', 'soil'];
export const DEFAULT_BACKFILL: BackfillKey = 'stone';

export type PresetKey = 'french_drain' | 'catch_basin' | 'downspout_extension' | 'curtain_drain';

/** The crew app's job-type chips: a typical depth, width, pipe and backfill for each. */
export const JOB_PRESETS: { key: PresetKey; depth_in: number; width_in: number; pipe_type: PipeKey; backfill: BackfillKey }[] = [
  { key: 'french_drain', depth_in: 18, width_in: 6, pipe_type: 'CORRUGATED_4_PERFORATED', backfill: 'stone' },
  { key: 'catch_basin', depth_in: 12, width_in: 6, pipe_type: 'PVC_4_SD_SOLID', backfill: 'soil' },
  { key: 'downspout_extension', depth_in: 8, width_in: 4, pipe_type: 'CORRUGATED_4_SOLID', backfill: 'soil' },
  { key: 'curtain_drain', depth_in: 24, width_in: 8, pipe_type: 'CORRUGATED_4_PERF_SOCK', backfill: 'stone' },
];

// ---- Slope (packages/takeoff/src/slope.js) ----------------------------------

/** Inches in the 10-foot run the drop is quoted over. */
export const SLOPE_RUN_INCHES = 120;

/** Gravity drainage, inches of fall per 10 feet: under 1.0 insufficient, 1.0-2.0 standard, over 2.0 optimal. */
export const SLOPE_THRESHOLDS = { minimum: 1.0, optimal: 2.0 } as const;

export type SlopeStatus = 'insufficient' | 'standard' | 'optimal';

const DEG = Math.PI / 180;

export function classifySlope(dropInches: number): SlopeStatus {
  const drop = Math.abs(dropInches);
  if (drop < SLOPE_THRESHOLDS.minimum) return 'insufficient';
  if (drop <= SLOPE_THRESHOLDS.optimal) return 'standard';
  return 'optimal';
}

/** Inches of drop per 10 feet for a pitch in degrees (less than 90). */
export function pitchToDropPer10Ft(pitchDegrees: number) {
  return SLOPE_RUN_INCHES * Math.tan(Math.abs(pitchDegrees) * DEG);
}

/** The pitch in degrees that gives `dropInches` per 10 feet. */
export function dropPer10FtToPitch(dropInches: number) {
  return Math.atan(dropInches / SLOPE_RUN_INCHES) / DEG;
}

/**
 * A run's slope from its length and total fall: inches per 10 feet (to the tenth, as the app
 * shows it, and classified on the shown value so "1.0 in" never reads as insufficient),
 * percent grade, inches per foot and degrees.
 */
export function slopeFromFall(lengthFt: number, fallIn: number) {
  const exact = (Math.abs(fallIn) / lengthFt) * 10;
  const shown = Math.round(exact * 10) / 10;
  return {
    dropPer10FtExact: exact,
    dropPer10Ft: shown,
    inPerFt: exact / 10,
    percent: (exact / SLOPE_RUN_INCHES) * 100,
    degrees: dropPer10FtToPitch(exact),
    status: classifySlope(shown),
  };
}

/** The total fall (inches) a run of `lengthFt` needs at `dropPer10Ft`. */
export const fallNeeded = (lengthFt: number, dropPer10Ft: number) => (dropPer10Ft * lengthFt) / 10;

// ---- Takeoff (packages/takeoff/src/drainageTakeoff.js) ----------------------

const CU_FT_PER_CU_YD = 27;
const IN_PER_FT = 12;

/** Rounds to `decimals` places, guarding against -0 and float noise. */
export function roundTo(value: number, decimals = 2) {
  const factor = 10 ** decimals;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded === 0 ? 0 : rounded;
}

/** Rounds UP to `decimals` places, trimming float noise first (110.00000000000001 ft is 110). */
export function ceilTo(value: number, decimals = 0) {
  const factor = 10 ** decimals;
  const rounded = Math.ceil(Number((value * factor).toFixed(6))) / factor;
  return rounded === 0 ? 0 : rounded;
}

export interface TakeoffInput {
  length_ft: number;
  /** At the head of the run when ground_drop_per_10ft is given. */
  depth_in: number;
  width_in: number;
  pipe_type: PipeKey;
  fabric_roll?: FabricRollKey;
  /** The site's measured fall, inches per 10 ft; null or undefined when unknown. */
  ground_drop_per_10ft?: number | null;
  /** The fall the pipe needs, inches per 10 ft (1 by default). */
  pipe_drop_per_10ft?: number;
  /** 'stone' by default. */
  backfill?: BackfillKey;
}

export function calculateTrenchProfile(lengthFt: number, headDepthIn: number, groundDropPer10Ft: number | null, pipeDropPer10Ft: number) {
  if (groundDropPer10Ft === null) return null;
  const shortfallPer10Ft = Math.max(0, pipeDropPer10Ft - groundDropPer10Ft);
  const addedDepthIn = (shortfallPer10Ft * lengthFt) / 10;
  const dischargeDepthIn = headDepthIn + addedDepthIn;
  const averageDepthIn = (headDepthIn + dischargeDepthIn) / 2;
  return {
    groundDropPer10Ft,
    pipeDropPer10Ft,
    headDepthIn,
    dischargeDepthIn,
    averageDepthIn,
    addedDepthIn,
    followsGround: addedDepthIn === 0,
    display: {
      dischargeDepthIn: ceilTo(dischargeDepthIn, 0),
      averageDepthIn: roundTo(averageDepthIn, 1),
      addedDepthIn: ceilTo(addedDepthIn, 0),
    },
  };
}

/**
 * Full takeoff for one trench run, with the app's defaults for waste, swell, stone density and
 * overlap. With a soil backfill, stone and fabric are zero and only the pipe's own volume of
 * soil is hauled off.
 */
export function calculateDrainageTakeoff(input: TakeoffInput) {
  const lengthFt = input.length_ft;
  const depthIn = input.depth_in;
  const widthIn = input.width_in;
  const pipe = PIPE_TYPES[input.pipe_type];
  const waste = DEFAULT_WASTE_FACTOR;
  const roll = FABRIC_ROLL_SIZES[input.fabric_roll ?? DEFAULT_FABRIC_ROLL];
  const groundDrop = input.ground_drop_per_10ft ?? null;
  const pipeDrop = input.pipe_drop_per_10ft ?? SLOPE_THRESHOLDS.minimum;
  const backfill = input.backfill ?? DEFAULT_BACKFILL;
  const stone = backfill === 'stone';

  const profile = calculateTrenchProfile(lengthFt, depthIn, groundDrop, pipeDrop);
  // A sloped floor holds the same as a level one at the average depth.
  const effectiveDepthIn = profile ? profile.averageDepthIn : depthIn;
  // Same order of operations as the app, so a value on a half-cent boundary rounds the same way.
  const crossSectionSqFt = (widthIn / IN_PER_FT) * (effectiveDepthIn / IN_PER_FT);
  const trenchVolumeCuFt = lengthFt * crossSectionSqFt;
  const pipeRadiusFt = pipe.outsideDiameterIn / 2 / IN_PER_FT;
  const pipeDisplacementCuFt = Math.min(lengthFt * Math.PI * pipeRadiusFt ** 2, trenchVolumeCuFt);

  const pipeFeet = lengthFt * (1 + waste);

  const netVolumeCuYd = stone ? (trenchVolumeCuFt - pipeDisplacementCuFt) / CU_FT_PER_CU_YD : 0;
  const tons = netVolumeCuYd * DEFAULT_AGGREGATE_DENSITY_TONS_PER_CU_YD * (1 + waste);

  const wrapWidthFt = (widthIn + 2 * effectiveDepthIn + widthIn + DEFAULT_FABRIC_OVERLAP_IN) / IN_PER_FT;
  const fabricSqFt = lengthFt === 0 || !stone ? 0 : lengthFt * wrapWidthFt;
  const rolls = fabricSqFt / (roll.widthFt * roll.lengthFt);

  const bankVolumeCuYd = trenchVolumeCuFt / CU_FT_PER_CU_YD;
  // Soil backfill: everything dug goes back in except where the pipe sits.
  const backfillCuYd = stone ? 0 : (trenchVolumeCuFt - pipeDisplacementCuFt) / CU_FT_PER_CU_YD;
  const haulOffCuYd = (bankVolumeCuYd - backfillCuYd) * (1 + DEFAULT_SOIL_SWELL_FACTOR);

  return {
    backfill,
    trench: { volumeCuYd: bankVolumeCuYd, profile },
    pipe: { linearFeet: pipeFeet, display: { linearFeet: ceilTo(pipeFeet, 0) } },
    aggregate: { netVolumeCuYd, tons, display: { tons: ceilTo(tons, 1) } },
    fabric: {
      wrapWidthFt,
      squareFeet: fabricSqFt,
      roll,
      rolls,
      display: { wrapWidthFt: roundTo(wrapWidthFt, 2), squareFeet: ceilTo(fabricSqFt, 0), rolls: ceilTo(rolls, 0) },
    },
    excavation: { bankVolumeCuYd, backfillCuYd, haulOffCuYd, display: { haulOffCuYd: ceilTo(haulOffCuYd, 1) } },
  };
}

export type Takeoff = ReturnType<typeof calculateDrainageTakeoff>;

// ---- Material costing (src/services/takeoffCosting.js, raw basis) -----------

/** Rounds money to cents, guarding against -0 and float noise. */
export function round2(value: number) {
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

export interface MaterialPrices {
  pipePerFoot?: number | null;
  gravelPerTon?: number | null;
  fabricPerRoll?: number | null;
  dumpPerCuYd?: number | null;
}

/**
 * Each priced line costs the quantity the job uses (rounded to 2 places), not the rounded-up
 * order, so leftover stone and fabric aren't charged to this job. Lines without a price are null,
 * and so are gravel and fabric for a soil backfill (the app leaves those lines off).
 */
export function costTakeoff(takeoff: Takeoff, prices: MaterialPrices) {
  const line = (quantity: number, price: number | null | undefined) =>
    price === null || price === undefined ? null : round2(roundTo(quantity, 2) * price);
  const lines = {
    pipe: line(takeoff.pipe.linearFeet, prices.pipePerFoot),
    gravel: takeoff.backfill === 'soil' ? null : line(takeoff.aggregate.tons, prices.gravelPerTon),
    fabric: takeoff.backfill === 'soil' ? null : line(takeoff.fabric.rolls, prices.fabricPerRoll),
    dump: line(takeoff.excavation.haulOffCuYd, prices.dumpPerCuYd),
  };
  const priced = Object.values(lines).filter((v): v is number => v !== null);
  return { lines, subtotal: priced.length ? round2(priced.reduce((a, b) => a + b, 0)) : null };
}

// ---- Markup and margin (src/services/estimateCalculations.js) ---------------

/** Price from cost and a percent markup, as an estimate line does it: markup = cost x percent. */
export function priceFromMarkup(cost: number, markupPercent: number) {
  const markupAmount = round2(cost * (markupPercent / 100));
  const price = round2(cost + markupAmount);
  return summarize(cost, price);
}

/** Price that gives a target margin (profit as a share of the price). Margin must be under 100%. */
export function priceFromMargin(cost: number, marginPercent: number) {
  return summarize(cost, round2(cost / (1 - marginPercent / 100)));
}

/** Price you already charge: what markup and margin it works out to. */
export const fromPrice = (cost: number, price: number) => summarize(cost, round2(price));

function summarize(cost: number, price: number) {
  const profit = round2(price - cost);
  return {
    cost: round2(cost),
    price,
    profit,
    markupPercent: cost > 0 ? round2((profit / cost) * 100) : null,
    marginPercent: price > 0 ? round2((profit / price) * 100) : null,
  };
}
