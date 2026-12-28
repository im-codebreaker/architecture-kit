import { priceOrder, type PricedLine } from '../../pricing'
import type { PaymentProvider } from './payment-provider'

export interface OrderLine extends PricedLine {
  productId: string
}

export interface Order {
  lines: OrderLine[]
  totalInCents: number
}

export interface OrderStore {
  save(order: Order): Promise<void>
}

export async function placeOrder(
  lines: OrderLine[],
  payments: PaymentProvider,
  store: OrderStore,
): Promise<Order> {
  const order = { lines, totalInCents: priceOrder(lines) }
  await payments.charge(order.totalInCents)
  await store.save(order)
  return order
}
