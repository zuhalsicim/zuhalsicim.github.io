// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Zuhal Karadavut

import { Suspense, lazy, useEffect, useState, useSyncExternalStore } from "react";
import type { Lang } from "../data/types.ts";
import { STRINGS } from "../i18n.ts";

const CommandPalette = lazy(async () => {
  const { CommandPalette: component } = await import("./CommandPalette.tsx");
  return { default: component };
});

function isApple(): boolean {
  return /Mac|iPhone|iPad/.test(navigator.userAgent);
}

/**
 * The button and the Ctrl+K (Cmd+K on Apple devices) shortcut. The palette itself is a separate
 * chunk, fetched the first time it opens.
 */
export function PaletteLauncher({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const [open, setOpen] = useState(false);
  // The platform never changes. The store form renders "Ctrl" while hydrating, as the prerendered
  // HTML does, and the real key right after, without a hydration mismatch.
  const apple = useSyncExternalStore(
    () => () => undefined,
    isApple,
    () => false,
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        className="launcher needs-js"
        aria-haspopup="dialog"
        aria-keyshortcuts={apple ? "Meta+K" : "Control+K"}
        onClick={() => {
          setOpen(true);
        }}
      >
        {t.palette} <kbd>{apple ? "⌘ K" : "Ctrl K"}</kbd>
      </button>
      {open && (
        <Suspense fallback={null}>
          <CommandPalette
            lang={lang}
            onClose={() => {
              setOpen(false);
            }}
          />
        </Suspense>
      )}
    </>
  );
}
