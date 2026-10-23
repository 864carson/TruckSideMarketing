/**
 * Prices and plan features, read straight from the kit's generated data.
 * Refresh kit/data from the app repo; don't type prices or plan names here.
 */
import plansData from '../../kit/data/plans.json';
import planFeaturesData from '../../kit/data/plan-features.json';
import featuresData from '../../kit/data/features.json';
import { heldBackFeatureKeys, heldBackFeatureIds } from '../config/site';
import { planFeaturesEs } from '../i18n/planFeatures.es';

export type Plan = (typeof plansData.plans)[number];
export type PlanFeature = (typeof planFeaturesData.planFeatures)[number];
export type Feature = (typeof featuresData.features)[number];

export const plans: Plan[] = plansData.plans;
export const extraSeat = plansData.extraSeat;
export const paymentGracePeriodDays = plansData.paymentGracePeriodDays;

/** DrainBid's fee on each online payment, every plan (app PAY-01), as copy writes it: "0.5%". Shown only with launch.ownStripeAccount. */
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

export const featuresForPlan = (planKey: string) => planFeatures.filter((f) => f.planKey === planKey);

// Every plan feature the site can show has Spanish, or the build stops.
const missingSpanish = planFeaturesData.planFeatures.filter((f) => f.built && !planFeaturesEs[f.key]).map((f) => f.key);
if (missingSpanish.length) throw new Error(`No Spanish for plan features ${missingSpanish.join(', ')} (src/i18n/planFeatures.es.ts)`);

/** A plan feature's name and description in `lang`. */
export const featureText = (f: PlanFeature, lang: 'en' | 'es') => (lang === 'es' ? planFeaturesEs[f.key] : { name: f.name, description: f.description });

export const features: Feature[] = featuresData.features.filter((f) => f.built && shown(f.feature) && !heldBackFeatureIds.has(f.id));

/** Whole dollars, as marketing headlines use them: $0, $39, $1,200. */
export const dollars = (amount: number) => `$${amount.toLocaleString('en-US')}`;
