// Helper functions for working with DingTalk targets (users/chats)

export function normalizeDingTalkTarget(target: string): string {
  // Normalize target identifier to standard format
  // Remove any prefixes and return clean ID
  return target.replace(/^(dingtalk|dt|user|chat|open_id|union_id):/i, "");
}

export function looksLikeDingTalkId(id: string): boolean {
  // Check if the ID looks like a valid DingTalk ID
  // DingTalk IDs typically follow certain patterns
  return /^[a-zA-Z0-9_-]+$/.test(id) && id.length >= 5;
}

export function formatDingTalkTarget(type: 'user' | 'chat', id: string): string {
  // Format target in standard notation
  return `${type}:${id}`;
}