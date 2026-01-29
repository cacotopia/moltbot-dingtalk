import type { MoltbotPluginApi } from "./src/temp-types/moltbot.js";
import { emptyPluginConfigSchema } from "./src/temp-types/moltbot.js";
import { dingtalkPlugin } from "./src/channel.js";
import { setDingTalkRuntime } from "./src/runtime.js";

export { monitorDingTalkProvider } from "./src/monitor.js";
export {
  sendMessageDingTalk,
  sendCardDingTalk,
  updateCardDingTalk,
  editMessageDingTalk,
  getMessageDingTalk,
} from "./src/send.js";
export {
  uploadImageDingTalk,
  uploadFileDingTalk,
  sendImageDingTalk,
  sendFileDingTalk,
  sendMediaDingTalk,
} from "./src/media.js";
export { probeDingTalk } from "./src/probe.js";
export {
  addReactionDingTalk,
  removeReactionDingTalk,
  listReactionsDingTalk,
  DingTalkEmoji,
} from "./src/reactions.js";
export { dingtalkPlugin } from "./src/channel.js";

const plugin = {
  id: "dingtalk",
  name: "DingTalk",
  description: "DingTalk channel plugin",
  configSchema: emptyPluginConfigSchema(),
  register(api: MoltbotPluginApi) {
    setDingTalkRuntime(api.runtime);
    api.registerChannel({ plugin: dingtalkPlugin });
  },
};

export default plugin;