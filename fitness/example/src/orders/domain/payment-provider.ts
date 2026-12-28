export interface PaymentProvider {
  charge(amountInCents: number): Promise<void>
}
