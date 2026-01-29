import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import type { DingTalkConfig, ResolvedDingTalkAccount } from "./types.js";

export function resolveDingTalkGroupToolPolicy(
  cfg: ClawdbotConfig,
  account: ResolvedDingTalkAccount,
  chatId: string
): { allowTools: boolean } {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  
  // By default, allow tools in groups based on policy settings
  const allowTools = true; // In real implementation, this would check group policies
  
  return { allowTools };
}

export function resolveDingTalkGroupConfig(
  cfg: ClawdbotConfig,
  chatId: string
): Partial<DingTalkConfig> | null {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  
  // Return channel config or null if disabled
  return channelCfg?.enabled ? channelCfg : null;
}

export function resolveDingTalkReplyPolicy(
  cfg: ClawdbotConfig,
  context: any // Would be DingTalkMessageContext in full implementation
): { shouldReply: boolean; reason?: string } {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  
  // Check if group requires mention
  if (context.chatType === 'group' && channelCfg?.requireMention) {
    // In real implementation, check if bot was mentioned
    const isMentioned = true; // Placeholder logic
    
    if (!isMentioned) {
      return { 
        shouldReply: false, 
        reason: "Bot not mentioned and requireMention is true" 
      };
    }
  }
  
  return { shouldReply: true };
}

export function resolveDingTalkAllowlistMatch(
  cfg: ClawdbotConfig,
  id: string,
  type: 'user' | 'chat'
): boolean {
  // In real implementation, check against allowlists
  return true; // Default to allowing
}

export function isDingTalkGroupAllowed(
  cfg: ClawdbotConfig,
  chatId: string
): boolean {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  
  // Check group policy
  switch (channelCfg?.groupPolicy) {
    case 'disabled':
      return false;
    case 'allowlist':
      // In real implementation, check if chatId is in allowlist
      return true;
    case 'open':
    default:
      return true;
  }
}