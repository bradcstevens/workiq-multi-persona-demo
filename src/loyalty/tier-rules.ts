export type Tier = "Explorer" | "Trailblazer" | "Summit";

interface TierRule {
  name: Tier;
  pointsPerDollar: number;
  annualSpendThreshold: number;
  perks: string[];
}

export const TIER_RULES: Record<Tier, TierRule> = {
  Explorer: {
    name: "Explorer",
    pointsPerDollar: 1,
    annualSpendThreshold: 0,
    perks: ["Free shipping over $50", "Birthday gift"],
  },
  Trailblazer: {
    name: "Trailblazer",
    pointsPerDollar: 1.5,
    annualSpendThreshold: 500,
    perks: ["Free shipping any order", "Early access to drops"],
  },
  Summit: {
    name: "Summit",
    pointsPerDollar: 2,
    annualSpendThreshold: 1500,
    perks: [
      "Free shipping any order",
      "Early access to drops",
      "Free returns",
      "Concierge styling",
    ],
  },
};
