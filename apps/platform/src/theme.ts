import { useSyncExternalStore } from "react";
import { z } from "zod";

export const themeSchema = z.enum(["light", "dark", "system"]);

export type Theme = z.infer<typeof themeSchema>;

const storageKey = "theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

let theme = readTheme();

function readTheme() {
  return themeSchema.catch("system").parse(localStorage.getItem(storageKey));
}

function applyTheme() {
  const dark = theme === "dark" || (theme === "system" && systemDark.matches);
  document.documentElement.classList.toggle("dark", dark);

  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

export function setTheme(next: Theme) {
  theme = next;
  localStorage.setItem(storageKey, next);
  applyTheme();
}

export function useTheme() {
  return useSyncExternalStore(subscribe, () => theme);
}

systemDark.addEventListener("change", applyTheme);

window.addEventListener("storage", (event) => {
  if (event.key === storageKey || event.key === null) {
    theme = readTheme();
    applyTheme();
  }
});
