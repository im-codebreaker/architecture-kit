import { createOrders } from './orders'

const orders = createOrders()

await orders.place([{ productId: 'mug', unitPriceInCents: 1200, quantity: 2 }])
