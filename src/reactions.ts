import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import type { DingTalkConfig } from "./types.js";
import { createDingTalkClient } from "./client.js";

// DingTalk emoji mappings
export enum DingTalkEmoji {
  Heart = "heart",
  ThumbsUp = "+1",
  ThumbsDown = "-1",
  Laugh = "laugh",
  Surprised = "surprised",
  Confused = "confused",
  Like = "like",
  Dislike = "dislike",
}

export async function addReactionDingTalk({
  cfg,
  messageId,
  emoji,
}: {
  cfg: ClawdbotConfig;
  messageId: string;
  emoji: DingTalkEmoji;
}): Promise<boolean> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would add a reaction via DingTalk API
  console.log(`[dingtalk] Adding reaction ${emoji} to message ${messageId}`);

  // Mock response
  return true;
}

export async function removeReactionDingTalk({
  cfg,
  messageId,
  emoji,
}: {
  cfg: ClawdbotConfig;
  messageId: string;
  emoji: DingTalkEmoji;
}): Promise<boolean> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would remove a reaction via DingTalk API
  console.log(`[dingtalk] Removing reaction ${emoji} from message ${messageId}`);

  // Mock response
  return true;
}

export async function listReactionsDingTalk({
  cfg,
  messageId,
}: {
  cfg: ClawdbotConfig;
  messageId: string;
}): Promise<Record<DingTalkEmoji, string[]>> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would list reactions via DingTalk API
  console.log(`[dingtalk] Listing reactions for message ${messageId}`);

  // Mock response
  return {
    [DingTalkEmoji.Heart]: ["user3"],
    [DingTalkEmoji.ThumbsUp]: ["user1", "user2"],
    [DingTalkEmoji.ThumbsDown]: [],
    [DingTalkEmoji.Laugh]: [],
    [DingTalkEmoji.Surprised]: [],
    [DingTalkEmoji.Confused]: [],
    [DingTalkEmoji.Like]: [],
    [DingTalkEmoji.Dislike]: [],
  };
}