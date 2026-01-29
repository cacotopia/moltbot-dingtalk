// DingTalk-specific types

export type DingTalkConfig = {
  enabled: boolean;
  clientId: string;
  clientSecret: string;
  connectionMode: 'websocket' | 'callback';
  dmPolicy: 'pairing' | 'open' | 'allowlist';
  groupPolicy: 'open' | 'allowlist' | 'disabled';
  requireMention: boolean;
  mediaMaxMb: number;
  renderMode: 'auto' | 'raw' | 'card';
  domain?: 'dingtalk' | 'other';
};

export type ResolvedDingTalkAccount = {
  id: string;
  displayName: string;
  avatarUrl?: string;
  config: DingTalkConfig;
};

export type DingTalkMessageContext = {
  messageId: string;
  chatId: string;
  chatType: 'p2p' | 'group';
  senderId: string;
  senderNick: string;
  conversationId: string;
  rootId?: string;
  parentId?: string;
};

export type DingTalkMediaInfo = {
  mediaId: string;
  fileName: string;
  fileSize: number;
  fileType: string;
};