import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import type { ResolvedDingTalkAccount, DingTalkConfig } from "./types.js";

export async function resolveDingTalkAccount(
  cfg: ClawdbotConfig,
  id: string
): Promise<ResolvedDingTalkAccount | null> {
  // In a real implementation, this would fetch account details from DingTalk API
  const accountCfg = cfg.channels?.dingtalk as DingTalkConfig;
  
  if (!accountCfg || !accountCfg.enabled) {
    return null;
  }

  return {
    id,
    displayName: `DingTalk User ${id}`,
    config: accountCfg,
  };
}

export function resolveDingTalkCredentials(cfg: ClawdbotConfig): {
  clientId: string;
  clientSecret: string;
} | null {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  
  if (!channelCfg?.clientId || !channelCfg?.clientSecret) {
    return null;
  }

  return {
    clientId: channelCfg.clientId,
    clientSecret: channelCfg.clientSecret,
  };
}