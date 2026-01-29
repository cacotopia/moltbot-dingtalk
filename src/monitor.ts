import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import { createDingTalkClient, connectDingTalkClient } from "./client.js";
import { handleDingTalkMessage } from "./bot.js";

export async function monitorDingTalkProvider(cfg: ClawdbotConfig) {
  console.log("[dingtalk] Starting DingTalk message monitor...");
  
  const channelCfg = cfg.channels?.dingtalk;
  if (!channelCfg?.enabled) {
    console.log("[dingtalk] Channel not enabled, skipping monitor");
    return;
  }

  // Create DingTalk client
  const client = createDingTalkClient(channelCfg);

  // Set up event handlers
  const eventHandlers = {
    handleMessage: async (incomingMsg: any) => {
      console.log("[dingtalk] Handling incoming message");
      try {
        await handleDingTalkMessage(cfg, incomingMsg);
      } catch (err) {
        console.error("[dingtalk] Error handling message:", err);
      }
    }
  };

  // Connect the client with event handlers
  await connectDingTalkClient(client, eventHandlers);
  
  console.log("[dingtalk] DingTalk monitor started successfully");
}