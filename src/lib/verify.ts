import type { Verify } from '../data/types';

/**
 * Preview builds show unconfirmed facts with a "to confirm" tag so they can be reviewed.
 * Production builds (the default, and the deploy workflow) never render them.
 */
export const SHOW_PENDING = import.meta.env.PUBLIC_SHOW_PENDING === '1';

export const shown = <T extends { verify: Verify }>(items: readonly T[]): T[] =>
  items.filter((x) => x.verify !== 'confirm' || SHOW_PENDING);

/** A single field of an otherwise publishable item that still needs confirmation. */
export const fieldShown = (item: { pending?: readonly string[] }, field: string) =>
  !item.pending?.includes(field) || SHOW_PENDING;

export const isPending = (item: { verify?: Verify; pending?: readonly string[] }, field?: string) =>
  SHOW_PENDING && (item.verify === 'confirm' || (field ? !!item.pending?.includes(field) : false));
