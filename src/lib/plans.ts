/**
 * Prices and plan features, read straight from the kit's generated data.
 * Refresh kit/data from the app repo; don't type prices or plan names here.
 */
import plansData from '../../kit/data/plans.json';
import planFeaturesData from '../../kit/data/plan-features.json';
import featuresData from '../../kit/data/features.json';
import { heldBackFeatureIds, heldBackFeatureKeys, heldBackWording } from '../config/site';
import type { Lang } from '../i18n';
import { planFeaturesEs } from '../i18n/plan-features.es';
import { appsEs, areasEs, featuresEs } from '../i18n/features.es';

export type Plan = (typeof plansData.plans)[number];
export type PlanFeature = (typeof planFeaturesData.planFeatures)[number];
export type Feature = (typeof featuresData.features)[number];

export const plans: Plan[] = plansData.plans;
export const extraSeat = plansData.extraSeat;
export const paymentGracePeriodDays = plansData.paymentGracePeriodDays;

/** TruckSide's fee on each online payment, every plan (app PAY-01), as copy writes it: "0.5%". Shown only with launch.ownStripeAccount. */
export const onlinePaymentFee = `${Math.round(plansData.onlinePaymentFee.rate * 10000) / 100}%`;

export const planByKey = (key: string): Plan => {
  const plan = plans.find((p) => p.key === key);
  if (!plan) throw new Error(`Unknown plan "${key}" (check kit/data/plans.json)`);
  return plan;
};

/** The recommended plan, outlined in orange on the pricing page. */
export const recommendedPlanKey = 'solo_founder';

/** Lowest paid monthly price, for "Plans from $39/month". */
export const lowestPaidMonthly = Math.min(...plans.filter((p) => p.monthlyPrice > 0).map((p) => p.monthlyPrice));

const shown = (key: string | null) => !key || !heldBackFeatureKeys.has(key);

export const planFeatures: PlanFeature[] = planFeaturesData.planFeatures.filter((f) => f.built && shown(f.key));

/** A plan's features, with Spanish names and descriptions on Spanish pages. */
export const featuresForPlan = (planKey: string, lang: Lang = 'en'): PlanFeature[] => {
  const list = planFeatures.filter((f) => f.planKey === planKey);
  if (lang === 'en') return list;
  return list.map((f) => {
    const es = planFeaturesEs[f.key];
    if (!es) console.warn(`No Spanish for plan feature "${f.key}": add it to src/i18n/plan-features.es.ts`);
    return es ? { ...f, ...es } : f;
  });
};

export const features: Feature[] = featuresData.features
  .filter((f) => f.built && shown(f.feature) && !heldBackFeatureIds.has(f.id))
  .map((f) => (heldBackWording[f.id] ? { ...f, description: heldBackWording[f.id].en } : f));

/** Every feature, with Spanish names, descriptions, apps and areas on Spanish pages. */
export const featuresFor = (lang: Lang): Feature[] => {
  if (lang === 'en') return features;
  return features.map((f) => {
    const es = featuresEs[f.id];
    if (!es) console.warn(`No Spanish for feature ${f.id} "${f.name}": add it to src/i18n/features.es.ts`);
    const description = heldBackWording[f.id]?.es ?? es?.[1] ?? f.description;
    return { ...f, name: es?.[0] ?? f.name, description, app: appsEs[f.app] ?? f.app, area: areasEs[f.area] ?? f.area };
  });
};

/** Whole dollars, as marketing headlines use them: $0, $39, $1,200. */
export const dollars = (amount: number) => `$${amount.toLocaleString('en-US')}`;
