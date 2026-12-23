import { useSyncExternalStore } from "react";

const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });

export function useContrast(text: string, surface: string) {
  return useSyncExternalStore(subscribe, () => contrast(luminance(text), luminance(surface)));
}

function subscribe(listener: () => void) {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });

  return () => observer.disconnect();
}

function contrast(first: number, second: number) {
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

function luminance(token: string) {
  if (!context) {
    return 0;
  }

  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--${token}`);
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0] = context.getImageData(0, 0, 1, 1).data;

  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
}

function linear(channel: number) {
  const value = channel / 255;

  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}
