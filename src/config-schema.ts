// Mock config schema for DingTalk configuration
// In a real implementation, this would use zod for validation

export const dingTalkConfigSchema = {
  parse: (data: any) => {
    // Basic validation
    if (!data.clientId) {
      throw new Error("Client ID is required");
    }
    if (!data.clientSecret) {
      throw new Error("Client Secret is required");
    }
    
    // Return validated data with defaults
    return {
      enabled: data.enabled ?? false,
      clientId: data.clientId,
      clientSecret: data.clientSecret,
      connectionMode: data.connectionMode ?? 'websocket',
      dmPolicy: data.dmPolicy ?? 'pairing',
      groupPolicy: data.groupPolicy ?? 'allowlist',
      requireMention: data.requireMention ?? true,
      mediaMaxMb: data.mediaMaxMb ?? 30,
      renderMode: data.renderMode ?? 'auto',
      domain: data.domain ?? 'dingtalk',
    };
  }
};

export type ValidatedDingTalkConfig = {
  enabled: boolean;
  clientId: string;
  clientSecret: string;
  connectionMode: 'websocket' | 'callback';
  dmPolicy: 'pairing' | 'open' | 'allowlist';
  groupPolicy: 'open' | 'allowlist' | 'disabled';
  requireMention: boolean;
  mediaMaxMb: number;
  renderMode: 'auto' | 'raw' | 'card';
  domain: 'dingtalk' | 'other';
};