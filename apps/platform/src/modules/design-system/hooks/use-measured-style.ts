import { useCallback, useState } from "react";

export function useMeasuredStyle(read: (style: CSSStyleDeclaration) => string) {
  const [value, setValue] = useState("");
  const ref = useCallback(
    (element: HTMLElement | null) => {
      if (element) {
        setValue(read(getComputedStyle(element)));
      }
    },
    [read],
  );

  return { ref, value };
}
