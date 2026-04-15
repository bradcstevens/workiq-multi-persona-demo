import { ServiceBusReceivedMessage, ProcessErrorArgs } from '@azure/service-bus';

export interface QueueHandler<T = unknown> {
  queueName: string;
  process: (message: T) => Promise<void>;
  onError?: (error: ProcessErrorArgs) => void;
  maxConcurrentCalls?: number;
}

export function createQueueProcessor(handler: QueueHandler): {
  processMessage: (message: ServiceBusReceivedMessage) => Promise<void>;
  processError: (args: ProcessErrorArgs) => Promise<void>;
} {
  return {
    processMessage: async (message: ServiceBusReceivedMessage) => {
      const body = message.body as typeof handler extends QueueHandler<infer T> ? T : unknown;
      await handler.process(body);
    },
    processError: async (args: ProcessErrorArgs) => {
      console.error(`[${handler.queueName}] Error:`, args.error.message);
      handler.onError?.(args);
    },
  };
}
