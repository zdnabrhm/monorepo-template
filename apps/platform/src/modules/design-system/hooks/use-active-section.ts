import { useSyncExternalStore } from "react";
import { useLocation } from "@tanstack/react-router";

const activationOffset = 96;

export function useActiveSection(sections: ReadonlyArray<{ id: string }>) {
  const hash = useLocation({ select: (location) => location.hash });

  return useSyncExternalStore(subscribe, () =>
    findActiveSection(
      sections.map((section) => section.id),
      hash,
    ),
  );
}

function subscribe(listener: () => void) {
  window.addEventListener("scroll", listener, { passive: true });
  window.addEventListener("resize", listener);

  return () => {
    window.removeEventListener("scroll", listener);
    window.removeEventListener("resize", listener);
  };
}

function findActiveSection(ids: ReadonlyArray<string>, hash: string) {
  const { scrollHeight } = document.documentElement;
  const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 1;

  if (atEnd) {
    return ids.includes(hash) && sectionTop(hash) >= 0 ? hash : ids.at(-1);
  }

  return ids.filter((id) => sectionTop(id) <= activationOffset).at(-1) ?? ids[0];
}

function sectionTop(id: string) {
  return document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
}
