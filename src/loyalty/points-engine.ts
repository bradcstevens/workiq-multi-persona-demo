import { TIER_RULES, type Tier } from "./tier-rules";
import type { Brand } from "../catalog/types";

interface PurchaseEvent {
  customerId: string;
  orderTotal: number;
  brand: Brand;
  isOmniHeatPurchase?: boolean;
  hasMembership: boolean;
}

export class PointsEngine {
  calculatePoints(event: PurchaseEvent, currentTier: Tier): number {
    if (!event.hasMembership) return 0;

    const rate = TIER_RULES[currentTier].pointsPerDollar;
    let points = Math.floor(event.orderTotal * rate);

    // TODO: confirm 2x bonus for Omni-Heat reflective product line
    if (event.isOmniHeatPurchase) {
      points *= 2;
    }

    return points;
  }

  // TODO: tier promotion when annualSpendThreshold reached mid-year
  // TODO: birthday bonus (2x points in birthday month)
  // TODO: refund / return point reversal logic
}
