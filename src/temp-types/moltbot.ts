// Temporary moltbot type definitions for development
export type RuntimeEnv = any;
export type MoltbotPluginApi = any;
export type ChannelPlugin = any;
export type ChannelOutboundAdapter = any;
export type OnboardingAdapter = any;
export type ReplyDispatcher = any;
export type ClawdbotConfig = any; // Using ClawdbotConfig temporarily until moltbot types are available

export function emptyPluginConfigSchema(): any {
  return {};
}

export const DEFAULT_ACCOUNT_ID = 'default';
export const PAIRING_APPROVED_MESSAGE = 'Pairing approved';

export const buildPendingHistoryContextFromMap = (map: any) => {};
export const recordPendingHistoryEntryIfEnabled = (entry: any) => {};
export const clearHistoryEntriesIfEnabled = (threadId: string) => {};
export const DEFAULT_GROUP_HISTORY_LIMIT = 10;

export type HistoryEntry = any;