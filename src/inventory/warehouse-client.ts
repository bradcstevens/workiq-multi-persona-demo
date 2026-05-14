interface WarehouseConfig {
  baseUrl: string;
  apiKey: string;
  warehouseIds: string[];
}

export interface StockDelta {
  sku: string;
  warehouseId: string;
  quantity: number;
  updatedAt: string;
}

export class WarehouseClient {
  constructor(private readonly config: WarehouseConfig) {}

  async fetchDeltas(since: Date): Promise<StockDelta[]> {
    // Connects to Columbia DC inventory system
    // (Portland HQ DC, Henderson NV DC, Robards KY DC)
    const url = `${this.config.baseUrl}/stock-deltas?since=${since.toISOString()}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${this.config.apiKey}` },
    });

    if (!res.ok) {
      throw new Error(`Warehouse sync failed: ${res.status}`);
    }

    return res.json();
  }
}
