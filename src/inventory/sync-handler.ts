import { WarehouseClient, type StockDelta } from "./warehouse-client";

type SyncListener = (delta: StockDelta) => void | Promise<void>;

export class InventorySyncHandler {
  private timer?: NodeJS.Timeout;
  private lastSyncedAt: Date = new Date();

  constructor(
    private readonly warehouse: WarehouseClient,
    private readonly intervalMs = 30_000,
  ) {}

  async syncOnce(): Promise<StockDelta[]> {
    const deltas = await this.warehouse.fetchDeltas(this.lastSyncedAt);
    this.lastSyncedAt = new Date();
    return deltas;
  }

  startContinuousSync(onUpdate: SyncListener): void {
    this.stop();
    this.timer = setInterval(async () => {
      const deltas = await this.syncOnce();
      for (const d of deltas) await onUpdate(d);
    }, this.intervalMs);
  }

  stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = undefined;
  }
}
