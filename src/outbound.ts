import type { ChannelOutboundAdapter } from "./temp-types/moltbot.js";
import { getDingTalkRuntime } from "./runtime.js";
import { sendMessageDingTalk } from "./send.js";
import { sendMediaDingTalk } from "./media.js";

export const dingtalkOutbound: ChannelOutboundAdapter = {
  deliveryMode: "direct",
  chunker: (text: string, limit: number) => getDingTalkRuntime().channel.text.chunkMarkdownText(text, limit),
  chunkerMode: "markdown",
  textChunkLimit: 4000,
  sendText: async ({ cfg, to, text }: { cfg: any; to: any; text: string }) => {
    const result = await sendMessageDingTalk({ cfg, to, text });
    return { channel: "dingtalk", ...result };
  },
  sendMedia: async ({ cfg, to, text, mediaUrl }: { cfg: any; to: any; text?: string; mediaUrl?: string }) => {
    // Send text first if provided
    if (text?.trim()) {
      await sendMessageDingTalk({ cfg, to, text });
    }

    // Upload and send media if URL provided
    if (mediaUrl) {
      try {
        const result = await sendMediaDingTalk({ cfg, to, mediaUrl });
        return { channel: "dingtalk", ...result };
      } catch (err) {
        // Log the error for debugging
        console.error(`[dingtalk] sendMediaDingTalk failed:`, err);
        // Fallback to URL link if upload fails
        const fallbackText = `📎 ${mediaUrl}`;
        const result = await sendMessageDingTalk({ cfg, to, text: fallbackText });
        return { channel: "dingtalk", ...result };
      }
    }

    // No media URL, just return text result
    const result = await sendMessageDingTalk({ cfg, to, text: text ?? "" });
    return { channel: "dingtalk", ...result };
  },
};