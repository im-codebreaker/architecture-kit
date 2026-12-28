import { placeOrder, type OrderLine } from './domain/order'
import { PostgresOrders } from './infrastructure/postgres-orders'
import { StripePayments } from './infrastructure/stripe-payments'

/** The only place that knows which payment provider and which database we use. */
export function createOrders() {
  const payments = new StripePayments()
  const store = new PostgresOrders()
  return { place: (lines: OrderLine[]) => placeOrder(lines, payments, store) }
}
