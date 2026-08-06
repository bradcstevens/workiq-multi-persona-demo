export interface ChargeResult {
  orderId: string;
  authCode: string;
  amountCharged: number;
}

export interface WalletAdapter {
  charge(paymentToken: string, cartId: string): Promise<ChargeResult>;
}

export class ApplePayAdapter implements WalletAdapter {
  async charge(paymentToken: string, cartId: string): Promise<ChargeResult> {
    // Decode Apple Pay token via Apple Pay JS payment session,
    // forward decrypted payload to payment processor (Cybersource).
    throw new Error("ApplePayAdapter.charge: not yet wired to processor");
  }
}

export class GooglePayAdapter implements WalletAdapter {
  async charge(paymentToken: string, cartId: string): Promise<ChargeResult> {
    // Decode Google Pay token (PaymentMethodToken), forward to processor.
    throw new Error("GooglePayAdapter.charge: not yet wired to processor");
  }
}
