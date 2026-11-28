"use client";

import { useState } from "react";

/** Copies `text` to the clipboard; label flips to "Copied" for 1.5 s. */
export function CopyButton({ text, label = "Copy link" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          window.prompt("Copy this link:", text);
        }
      }}
    >
      {done ? "Copied" : label}
    </button>
  );
}
