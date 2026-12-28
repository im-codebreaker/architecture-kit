import type { PaymentProvider } from '../domain/payment-provider'

export class StripePayments implements PaymentProvider {
  async charge(_amountInCents: number): Promise<void> {
    // A real project calls the Stripe API here.
  }
}
