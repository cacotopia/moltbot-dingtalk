import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import type { DingTalkConfig } from "./types.js";
import { createDingTalkClient } from "./client.js";

/**
 * Show typing indicator in DingTalk
 * Since DingTalk doesn't have a native typing indicator API,
 * we simulate it by adding a temporary reaction or sending a temporary message
 */
export async function showTypingIndicatorDingTalk({
  cfg,
  chatId,
}: {
  cfg: ClawdbotConfig;
  chatId: string;
}): Promise<void> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would show a typing indicator
  // For now, we'll just log that we're showing typing
  console.log(`[dingtalk] Showing typing indicator in chat ${chatId}`);
}

/**
 * Hide typing indicator in DingTalk
 */
export async function hideTypingIndicatorDingTalk({
  cfg,
  chatId,
}: {
  cfg: ClawdbotConfig;
  chatId: string;
}): Promise<void> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would hide the typing indicator
  // For now, we'll just log that we're hiding typing
  console.log(`[dingtalk] Hiding typing indicator in chat ${chatId}`);
}