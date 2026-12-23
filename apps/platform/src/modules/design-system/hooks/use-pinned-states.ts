import { useEffect } from "react";

const statePattern = /(?<!\\|:is\():(hover|focus-visible|active)(?![-\w])/g;

export function usePinnedStates() {
  useEffect(() => {
    pinStates();
    const observer = new MutationObserver(pinStates);
    observer.observe(document.head, { childList: true, characterData: true, subtree: true });

    return () => observer.disconnect();
  }, []);
}

function pinStates() {
  for (const style of document.head.querySelectorAll("style[data-vite-dev-id]")) {
    const css = style.textContent ?? "";
    const pinned = css.replaceAll(statePattern, ':is(:$1, [data-pinned~="$1"])');

    if (pinned !== css) {
      style.textContent = pinned;
    }
  }
}
