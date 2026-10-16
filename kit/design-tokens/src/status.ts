import type { ToneName } from './themes.ts';

/**
 * Which badge tone and label each backend status gets, so an 'approved'
 * estimate looks the same in the admin site, the customer site and the phone.
 *
 *   success (mint)   -- done and good for the customer: approved, paid, completed
 *   pending (purple) -- quiet, system-owned in-between states: draft, in progress
 *   action (orange)  -- needs someone to act now
 *   danger (red)     -- something failed
 *   neutral (grey)   -- informational or closed
 *
 * Keys mirror the status lists in src/models and src/config on the API.
 */
export interface StatusStyle {
  tone: ToneName;
  label: string;
}

type StatusMap = Record<string, StatusStyle>;

export const jobStatus = {
  estimating: { tone: 'pending', label: 'Estimating' },
  approved: { tone: 'success', label: 'Job Approved' },
  scheduled: { tone: 'pending', label: 'Scheduled' },
  in_progress: { tone: 'pending', label: 'In Progress' },
  completed: { tone: 'success', label: 'Completed' },
  cancelled: { tone: 'neutral', label: 'Cancelled' }
} satisfies StatusMap;

export const estimateStatus = {
  draft: { tone: 'pending', label: 'Draft' },
  sent: { tone: 'neutral', label: 'Sent' },
  approved: { tone: 'success', label: 'Approved' },
  rejected: { tone: 'neutral', label: 'Rejected' },
  expired: { tone: 'neutral', label: 'Expired' },
  superseded: { tone: 'neutral', label: 'Superseded' }
} satisfies StatusMap;

export const changeOrderStatus = {
  pending: { tone: 'action', label: 'Awaiting Approval' },
  approved: { tone: 'success', label: 'Approved' },
  rejected: { tone: 'neutral', label: 'Rejected' },
  cancelled: { tone: 'neutral', label: 'Cancelled' }
} satisfies StatusMap;

export const messageStatus = {
  queued: { tone: 'pending', label: 'Queued' },
  sent: { tone: 'neutral', label: 'Sent' },
  delivered: { tone: 'success', label: 'Delivered' },
  received: { tone: 'neutral', label: 'Received' },
  failed: { tone: 'danger', label: 'Failed' }
} satisfies StatusMap;

export const statusMaps = {
  job: jobStatus,
  estimate: estimateStatus,
  changeOrder: changeOrderStatus,
  message: messageStatus
} as const;

export type StatusDomain = keyof typeof statusMaps;

/** Unknown statuses fall back to a neutral badge with a humanized label instead of crashing. */
export function statusStyle(domain: StatusDomain, status: string): StatusStyle {
  const map: StatusMap = statusMaps[domain];
  if (Object.hasOwn(map, status)) return map[status];
  const label = status.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
  return { tone: 'neutral', label };
}
