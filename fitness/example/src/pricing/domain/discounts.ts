/** 10% off from 100 euros. */
export function applyDiscount(totalInCents: number): number {
  return totalInCents >= 10_000 ? Math.round(totalInCents * 0.9) : totalInCents
}
