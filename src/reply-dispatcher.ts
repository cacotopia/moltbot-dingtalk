import type { ReplyDispatcher } from "./temp-types/moltbot.js";
import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import type { ResolvedDingTalkAccount, DingTalkMessageContext, DingTalkConfig } from "./types.js";
import { sendMessageDingTalk, sendCardDingTalk } from "./send.js";
import { getDingTalkRuntime } from "./runtime.js";

export type DingTalkReplyOptions = {
  cfg: ClawdbotConfig;
  context: DingTalkMessageContext;
  account: ResolvedDingTalkAccount;
};

export function createDingTalkReplyDispatcher(options: DingTalkReplyOptions): ReplyDispatcher {
  const { cfg, context, account } = options;
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;

  return {
    async initial(text: string, opts?: any) {
      // Send the initial reply
      const target: { type: 'user' | 'chat'; id: string } = {
        type: context.chatType === 'p2p' ? 'user' : 'chat',
        id: context.chatId
      };

      // Determine if we should send as card based on render mode
      if (channelCfg?.renderMode === 'card' || 
          (channelCfg?.renderMode === 'auto' && (text.includes('```') || text.includes('|')))) {
        // Send as card if render mode is card or auto and content has code blocks or tables
        await sendCardDingTalk({
          cfg,
          to: target,
          content: {
            title: "Response",
            text: text,
          },
        });
      } else {
        // Send as plain text
        await sendMessageDingTalk({
          cfg,
          to: target,
          text,
        });
      }

      return {
        id: `reply_${Date.now()}`,
        update: async (updatedText: string) => {
          // In DingTalk, we typically can't update messages directly
          // So we'll send a new message indicating the update
          await sendMessageDingTalk({
            cfg,
            to: target,
            text: `Updated: ${updatedText}`,
          });
        },
        close: async () => {
          // Nothing specific to do for closing in DingTalk
        }
      };
    },

    async error(error: any) {
      // Send error message to user
      const target: { type: 'user' | 'chat'; id: string } = {
        type: context.chatType === 'p2p' ? 'user' : 'chat',
        id: context.chatId
      };

      await sendMessageDingTalk({
        cfg,
        to: target,
        text: `Error: ${error.message || error}`,
      });
    }
  };
}