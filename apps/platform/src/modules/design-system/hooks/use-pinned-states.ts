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
  for (const sheet of document.styleSheets) {
    pinRules(sheet.cssRules);
  }
}

function pinRules(rules: CSSRuleList) {
  for (const rule of rules) {
    if (isStyleRule(rule)) {
      const pinned = rule.selectorText.replaceAll(statePattern, ':is(:$1, [data-pinned~="$1"])');

      if (pinned !== rule.selectorText) {
        rule.selectorText = pinned;
      }
    }

    if (isGroupingRule(rule)) {
      pinRules(rule.cssRules);
    }
  }
}

function isStyleRule(rule: CSSRule): rule is CSSStyleRule {
  return "selectorText" in rule;
}

function isGroupingRule(rule: CSSRule): rule is CSSGroupingRule {
  return "cssRules" in rule;
}
