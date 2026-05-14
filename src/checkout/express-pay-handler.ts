import {
  ApplePayAdapter,
  GooglePayAdapter,
  type ChargeResult,
  type WalletAdapter,
} from "./wallet-adapters";

type Wallet = "apple-pay" | "google-pay";

interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

interface ExpressCheckoutRequest {
  wallet: Wallet;
  cartId: string;
  paymentToken: string;
  shippingAddress?: Address;
}

export class ExpressPayHandler {
  private readonly adapters: Record<Wallet, WalletAdapter>;

  constructor(applePay = new ApplePayAdapter(), googlePay = new GooglePayAdapter()) {
    this.adapters = {
      "apple-pay": applePay,
      "google-pay": googlePay,
    };
  }

  async processPayment(req: ExpressCheckoutRequest): Promise<ChargeResult> {
    const adapter = this.adapters[req.wallet];
    if (!adapter) throw new Error(`Unsupported wallet: ${req.wallet}`);
    return adapter.charge(req.paymentToken, req.cartId);
  }
}
