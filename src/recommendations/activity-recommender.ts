import { FeatureStore, type CandidateProduct, type CustomerFeatures } from "./feature-store";

export type Activity =
  | "hiking"
  | "skiing"
  | "fishing"
  | "running"
  | "winter-commute"
  | "casual";

export interface WeatherContext {
  forecastTempF: number;
  precipChance: number;
  windMph: number;
}

interface RecommendationRequest {
  customerId: string;
  activity?: Activity;
  weatherContext?: WeatherContext;
  recentBrowsing?: string[];
}

export interface ProductScore {
  productId: string;
  score: number;
  reason: string;
}

export class ActivityRecommender {
  constructor(private readonly features: FeatureStore) {}

  async recommend(req: RecommendationRequest, limit = 10): Promise<ProductScore[]> {
    // TODO: replace heuristic scoring with the production model
    //       from the agentic-AI initiative (see issue #4)
    const customer = await this.features.getCustomerFeatures(req.customerId);
    const candidates = await this.features.getCandidates(req.activity);

    return candidates
      .map((c) => ({
        productId: c.id,
        score: this.score(c, customer, req.weatherContext),
        reason: this.explain(c, req.activity, req.weatherContext),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  private score(_c: CandidateProduct, _f: CustomerFeatures, _w?: WeatherContext): number {
    // Placeholder — real ranking lives in the model service
    return Math.random();
  }

  private explain(_c: CandidateProduct, activity?: Activity, weather?: WeatherContext): string {
    if (activity === "hiking" && (weather?.precipChance ?? 0) > 0.5) {
      return "Waterproof shell — rain on your planned hike";
    }
    if (activity === "skiing" && (weather?.forecastTempF ?? 99) < 20) {
      return "Insulated for sub-20°F slope conditions";
    }
    return "Matches your activity profile";
  }
}
