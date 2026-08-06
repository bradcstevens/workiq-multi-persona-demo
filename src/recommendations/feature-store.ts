export interface CustomerFeatures {
  customerId: string;
  preferredBrands: string[];
  pastActivities: string[];
  avgOrderValue: number;
  loyaltyTier: string;
}

export interface CandidateProduct {
  id: string;
  activityTags: string[];
  brand: string;
}

export class FeatureStore {
  async getCustomerFeatures(customerId: string): Promise<CustomerFeatures> {
    // TODO: wire to the semantic layer from issue #7 once available
    throw new Error("Feature store not yet wired — depends on #7");
  }

  async getCandidates(activity?: string): Promise<CandidateProduct[]> {
    // TODO: query catalog service filtered by activity tags
    return [];
  }
}
