/**
 * The markup a business needs: a year of job costs and overhead, and the profit wanted as a share
 * of sales. The site's own math (the app has no equivalent), so it isn't in takeoff.ts.
 *
 *   sales = (job costs + overhead) / (1 - profit share)
 *   margin = (sales - job costs) / sales
 *   markup = (sales - job costs) / job costs
 */
import { round2 } from './takeoff';

export function markupForOverhead(jobCosts: number, overhead: number, profitPercent: number) {
  const sales = (jobCosts + overhead) / (1 - profitPercent / 100);
  const grossProfit = sales - jobCosts;
  return {
    sales: round2(sales),
    profit: round2(sales - jobCosts - overhead),
    marginPercent: round2((grossProfit / sales) * 100),
    markupPercent: round2((grossProfit / jobCosts) * 100),
    /** Overhead as a share of sales: the part of the margin that pays for it. */
    overheadPercent: round2((overhead / sales) * 100),
    /** The markup that covers overhead and nothing more. */
    breakEvenMarkupPercent: round2((overhead / jobCosts) * 100),
  };
}
