import type { RuntimeEnv } from "./temp-types/moltbot.js";

let _runtime: RuntimeEnv | null = null;

export function getDingTalkRuntime(): RuntimeEnv {
  if (!_runtime) {
    throw new Error("[dingtalk] Runtime not initialized");
  }
  return _runtime;
}

export function setDingTalkRuntime(runtime: RuntimeEnv) {
  _runtime = runtime;
}