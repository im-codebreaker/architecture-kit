import { applyDiscount } from './discounts'

export interface PricedLine {
  unitPriceInCents: number
  quantity: number
}

export function priceOrder(lines: PricedLine[]): number {
  const total = lines.reduce((sum, line) => sum + line.unitPriceInCents * line.quantity, 0)
  return applyDiscount(total)
}
