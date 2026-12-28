import type { Order, OrderStore } from '../domain/order'

export class PostgresOrders implements OrderStore {
  async save(_order: Order): Promise<void> {
    // A real project runs an INSERT here.
  }
}
