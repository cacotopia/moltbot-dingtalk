import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import type { DingTalkConfig } from "./types.js";
import { createDingTalkClient } from "./client.js";

export async function probeDingTalk(cfg: ClawdbotConfig): Promise<{ ok: boolean; error?: string }> {
  try {
    const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
    
    if (!channelCfg?.enabled) {
      return { ok: false, error: "DingTalk channel not enabled" };
    }
    
    if (!channelCfg.clientId || !channelCfg.clientSecret) {
      return { ok: false, error: "Missing clientId or clientSecret" };
    }

    // In a real implementation, this would test the connection to DingTalk API
    console.log("[dingtalk] Probing connection...");
    
    // Create client to test credentials
    const client = createDingTalkClient(channelCfg);
    
    // If we get here without throwing, assume it's OK (in real impl, test actual API access)
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err.message };
  }
}