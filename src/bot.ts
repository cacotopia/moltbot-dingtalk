import type { ClawdbotConfig, RuntimeEnv } from "./temp-types/moltbot.js";
import {
  buildPendingHistoryContextFromMap,
  recordPendingHistoryEntryIfEnabled,
  clearHistoryEntriesIfEnabled,
  DEFAULT_GROUP_HISTORY_LIMIT,
  type HistoryEntry,
} from "./temp-types/moltbot.js";
import type { DingTalkConfig, DingTalkMessageContext, DingTalkMediaInfo } from "./types.js";
import { getDingTalkRuntime } from "./runtime.js";
import {
  resolveDingTalkGroupConfig,
  resolveDingTalkReplyPolicy,
  resolveDingTalkAllowlistMatch,
  isDingTalkGroupAllowed,
} from "./policy.js";
import { createDingTalkReplyDispatcher } from "./reply-dispatcher.js";
import { getMessageDingTalk } from "./send.js";
import { downloadImageDingTalk, downloadMessageResourceDingTalk } from "./media.js";

export type DingTalkMessageEvent = {
  sender: {
    sender_id: {
      open_id?: string;
      user_id?: string;
      union_id?: string;
    };
    sender_type?: string;
    tenant_key?: string;
  };
  conversation: {
    conversation_id: string;
    conversation_type: "1" | "2"; // 1: private chat, 2: group chat
    chat_id: string;
  };
  msgId: string;
  createAt: number;
  content: string;
  msgtype: string; // text, image, file, etc.
  mentions?: Array<{
    dingtalkId: string;
    staffId: string;
    userName: string;
  }>;
};

export async function handleDingTalkMessage(
  cfg: ClawdbotConfig,
  event: DingTalkMessageEvent
) {
  console.log("[dingtalk] Processing incoming message:", event.msgId);

  try {
    // Parse message content
    const content = JSON.parse(event.content);
    const text = content.text || content.content || "";

    // Build message context
    const context: DingTalkMessageContext = {
      messageId: event.msgId,
      chatId: event.conversation.chat_id,
      chatType: event.conversation.conversation_type === "1" ? "p2p" : "group",
      senderId: event.sender.sender_id.open_id || event.sender.sender_id.user_id || "unknown",
      senderNick: event.sender.sender_id.union_id || "Unknown User",
      conversationId: event.conversation.conversation_id,
    };

    // Check reply policy
    const policyResult = resolveDingTalkReplyPolicy(cfg, context);
    if (!policyResult.shouldReply) {
      console.log(`[dingtalk] Skipping message due to policy: ${policyResult.reason}`);
      return;
    }

    // Check if group is allowed (if it's a group message)
    if (context.chatType === "group") {
      const isAllowed = isDingTalkGroupAllowed(cfg, context.chatId);
      if (!isAllowed) {
        console.log(`[dingtalk] Group ${context.chatId} not allowed`);
        return;
      }
    }

    // Resolve account
    const runtime = getDingTalkRuntime();
    const account = await runtime.getAccount("dingtalk", context.senderId);
    if (!account) {
      console.error(`[dingtalk] Could not resolve account for user ${context.senderId}`);
      return;
    }

    // Process any media in the message
    let mediaInfo: DingTalkMediaInfo | undefined;
    if (event.msgtype === "image" || event.msgtype === "file") {
      // In a real implementation, we'd extract media info from the event
      console.log(`[dingtalk] Processing ${event.msgtype} message`);
    }

    // Create reply dispatcher
    const dispatcher = createDingTalkReplyDispatcher({
      cfg,
      context,
      account,
    });

    // Dispatch to agent
    await runtime.agent.dispatch({
      channelId: "dingtalk",
      accountId: account.id,
      threadId: context.conversationId,
      text,
      media: mediaInfo ? [mediaInfo] : [],
      reply: dispatcher,
    });

    console.log(`[dingtalk] Successfully processed message ${event.msgId}`);
  } catch (err) {
    console.error("[dingtalk] Error processing message:", err);
  }
}