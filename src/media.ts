import type { ClawdbotConfig } from "./temp-types/moltbot.js";
import type { DingTalkConfig } from "./types.js";
import { getDingTalkRuntime } from "./runtime.js";
import { createDingTalkClient } from "./client.js";

type Target = {
  type: 'user' | 'chat';
  id: string;
};

type MediaResult = {
  mediaId: string;
  url: string;
};

export async function uploadImageDingTalk({
  cfg,
  imageBuffer,
  fileName,
}: {
  cfg: ClawdbotConfig;
  imageBuffer: Uint8Array;
  fileName: string;
}): Promise<MediaResult> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would upload an image via DingTalk API
  console.log(`[dingtalk] Uploading image ${fileName}`);

  // Mock response
  return {
    mediaId: `mock_img_${Date.now()}`,
    url: `https://mock.dingtalk.com/image/${Date.now()}.jpg`,
  };
}

export async function uploadFileDingTalk({
  cfg,
  fileBuffer,
  fileName,
}: {
  cfg: ClawdbotConfig;
  fileBuffer: Uint8Array;
  fileName: string;
}): Promise<MediaResult> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would upload a file via DingTalk API
  console.log(`[dingtalk] Uploading file ${fileName}`);

  // Mock response
  return {
    mediaId: `mock_file_${Date.now()}`,
    url: `https://mock.dingtalk.com/file/${Date.now()}.pdf`,
  };
}

export async function sendImageDingTalk({
  cfg,
  to,
  imageUrl,
}: {
  cfg: ClawdbotConfig;
  to: Target;
  imageUrl: string;
}): Promise<MediaResult> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would send an image via DingTalk API
  console.log(`[dingtalk] Sending image to ${to.type}:${to.id}`, imageUrl);

  // Mock response
  return {
    mediaId: `mock_img_msg_${Date.now()}`,
    url: imageUrl,
  };
}

export async function sendFileDingTalk({
  cfg,
  to,
  fileUrl,
  fileName,
}: {
  cfg: ClawdbotConfig;
  to: Target;
  fileUrl: string;
  fileName: string;
}): Promise<MediaResult> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would send a file via DingTalk API
  console.log(`[dingtalk] Sending file to ${to.type}:${to.id}`, fileUrl, fileName);

  // Mock response
  return {
    mediaId: `mock_file_msg_${Date.now()}`,
    url: fileUrl,
  };
}

export async function sendMediaDingTalk({
  cfg,
  to,
  mediaUrl,
}: {
  cfg: ClawdbotConfig;
  to: Target;
  mediaUrl: string;
}): Promise<MediaResult> {
  const channelCfg = cfg.channels?.dingtalk as DingTalkConfig;
  const client = createDingTalkClient(channelCfg);

  // In a real implementation, this would send media via DingTalk API
  console.log(`[dingtalk] Sending media to ${to.type}:${to.id}`, mediaUrl);

  // Mock response
  return {
    mediaId: `mock_media_${Date.now()}`,
    url: mediaUrl,
  };
}

export async function downloadImageDingTalk(imageUrl: string): Promise<Uint8Array> {
  // In a real implementation, this would download an image from DingTalk
  console.log(`[dingtalk] Downloading image`, imageUrl);
  
  // Mock response - returning an empty buffer
  return new Uint8Array();
}

export async function downloadMessageResourceDingTalk(messageId: string, resourceId: string): Promise<Uint8Array> {
  // In a real implementation, this would download media from a DingTalk message
  console.log(`[dingtalk] Downloading message resource`, messageId, resourceId);
  
  // Mock response - returning an empty buffer
  return new Uint8Array();
}