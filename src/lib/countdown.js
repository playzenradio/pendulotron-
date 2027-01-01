import { Capacitor, registerPlugin } from "@capacitor/core";

const KEY = "pendulotron_result";
export const Countdown = registerPlugin("Countdown");
export const isNative = Capacitor.isNativePlatform();

export function loadResult() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function saveResult(result) {
  localStorage.setItem(KEY, JSON.stringify(result));
}

export function clearResult() {
  localStorage.removeItem(KEY);
  if (isNative) Countdown.stop().catch(console.error);
}
