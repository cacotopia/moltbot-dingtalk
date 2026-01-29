import { DingTalkStreamClient, IContext, ILogger } from 'dingtalk-stream';
import type { DingTalkConfig } from './types.js';

export type DingTalkSDKClient = DingTalkStreamClient;

export function createDingTalkClient(cfg: DingTalkConfig): DingTalkSDKClient {
  const client = new DingTalkStreamClient({
    clientId: cfg.clientId,
    clientSecret: cfg.clientSecret,
  });

  return client;
}

export async function connectDingTalkClient(client: DingTalkSDKClient, eventHandlers: any) {
  // Register event listeners
  client.on('connection_opened', () => {
    console.log('[dingtalk] Connected to DingTalk stream');
  });

  client.on('connection_error', (err: any) => {
    console.error('[dingtalk] Connection error:', err);
  });

  client.on('connection_closed', () => {
    console.log('[dingtalk] Connection closed');
  });

  // Register callback event handler for incoming messages
  client.registerCallbackListener('org.dingtalk.openconversation.action_card_v1', {
    callback: (data: any) => {
      console.log('[dingtalk] Received action card event:', data);
    }
  });

  // Register chatbot message listener
  client.registerChatBotListener({
    callback: (incomingMsg: any) => {
      console.log('[dingtalk] Received message:', incomingMsg);
      eventHandlers.handleMessage?.(incomingMsg);
    }
  });

  // Start the client
  client.start();
}