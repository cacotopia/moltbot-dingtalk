import type { ChannelPlugin, ClawdbotConfig } from "./temp-types/moltbot.js";
import { DEFAULT_ACCOUNT_ID, PAIRING_APPROVED_MESSAGE } from "./temp-types/moltbot.js";
import type { ResolvedDingTalkAccount, DingTalkConfig } from "./types.js";
import { resolveDingTalkAccount, resolveDingTalkCredentials } from "./accounts.js";
import { dingtalkOutbound } from "./outbound.js";
import { probeDingTalk } from "./probe.js";
import { resolveDingTalkGroupToolPolicy } from "./policy.js";
import { normalizeDingTalkTarget, looksLikeDingTalkId, formatDingTalkTarget } from "./targets.js";
import { sendMessageDingTalk } from "./send.js";
import {
  listDingTalkDirectoryPeers,
  listDingTalkDirectoryGroups,
  listDingTalkDirectoryPeersLive,
  listDingTalkDirectoryGroupsLive,
} from "./directory.js";
import { dingtalkOnboardingAdapter } from "./onboarding.js";

const meta = {
  id: "dingtalk",
  label: "DingTalk",
  selectionLabel: "DingTalk (钉钉)",
  docsPath: "/channels/dingtalk",
  docsLabel: "dingtalk",
  blurb: "钉钉 enterprise messaging.",
  aliases: ["dt"],
  order: 80,
} as const;

export const dingtalkPlugin: ChannelPlugin<ResolvedDingTalkAccount> = {
  id: "dingtalk",
  meta: {
    ...meta,
  },
  pairing: {
    idLabel: "dingtalkUserId",
    normalizeAllowEntry: (entry) => entry.replace(/^(dingtalk|user|open_id):/i, ""),
    notifyApproval: async ({ cfg, id }) => {
      await sendMessageDingTalk({
        cfg,
        to: { type: "user", id },
        text: PAIRING_APPROVED_MESSAGE,
      });
    },
  },
  onboarding: dingtalkOnboardingAdapter,
  directory: {
    peers: {
      static: listDingTalkDirectoryPeers,
      live: listDingTalkDirectoryPeersLive,
    },
    groups: {
      static: listDingTalkDirectoryGroups,
      live: listDingTalkDirectoryGroupsLive,
    },
  },
  outbound: dingtalkOutbound,
  probe: probeDingTalk,
  resolveAccount: resolveDingTalkAccount,
  resolveCredentials: resolveDingTalkCredentials,
  resolveGroupToolPolicy: resolveDingTalkGroupToolPolicy,
  normalizeTarget: normalizeDingTalkTarget,
  looksLikeTargetId: looksLikeDingTalkId,
  formatTarget: formatDingTalkTarget,
  text: {
    chunkMarkdownText: (text, limit) => {
      // Simple chunking implementation - in real implementation would handle DingTalk-specific text limits
      const chunks = [];
      for (let i = 0; i < text.length; i += limit) {
        chunks.push(text.substring(i, i + limit));
      }
      return chunks;
    },
  },
  history: {
    clearTrigger: "/new",
    clearConfirmation: "New conversation started",
  },
};