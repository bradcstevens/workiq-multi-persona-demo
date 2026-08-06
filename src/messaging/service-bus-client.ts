import { ServiceBusClient, ServiceBusSender, ServiceBusReceiver } from '@azure/service-bus';

interface MessageOptions {
  contentType?: string;
  correlationId?: string;
  sessionId?: string;
  timeToLive?: number;
}

export class ServiceBusManager {
  private client: ServiceBusClient;
  private senders: Map<string, ServiceBusSender> = new Map();
  private receivers: Map<string, ServiceBusReceiver> = new Map();

  constructor(connectionString: string) {
    this.client = new ServiceBusClient(connectionString);
  }

  async sendMessage(queueName: string, body: unknown, options?: MessageOptions): Promise<void> {
    const sender = this.getSender(queueName);
    await sender.sendMessages({
      body,
      contentType: options?.contentType || 'application/json',
      correlationId: options?.correlationId,
      sessionId: options?.sessionId,
      timeToLiveInMs: options?.timeToLive,
    });
  }

  async sendBatch(queueName: string, messages: unknown[]): Promise<void> {
    const sender = this.getSender(queueName);
    const batch = await sender.createMessageBatch();

    for (const msg of messages) {
      if (!batch.tryAddMessage({ body: msg })) {
        await sender.sendMessages(batch);
        const newBatch = await sender.createMessageBatch();
        if (!newBatch.tryAddMessage({ body: msg })) {
          throw new Error('Message too large for batch');
        }
      }
    }

    await sender.sendMessages(batch);
  }

  private getSender(queueName: string): ServiceBusSender {
    if (!this.senders.has(queueName)) {
      this.senders.set(queueName, this.client.createSender(queueName));
    }
    return this.senders.get(queueName)!;
  }

  async close(): Promise<void> {
    for (const sender of this.senders.values()) await sender.close();
    for (const receiver of this.receivers.values()) await receiver.close();
    await this.client.close();
  }
}
