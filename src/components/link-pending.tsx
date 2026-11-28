"use client";

import { useLinkStatus } from "next/link";

/**
 * Put inside a <Link>: while that navigation is pending, shows a top progress bar and marks the link
 * (style the link with `has-[[data-pending]]:…`). Gives instant click feedback on blocking navigations.
 */
export function LinkPending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <span data-pending aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 block h-0.5 origin-left bg-accent motion-safe:animate-[okane-progress_8s_cubic-bezier(.1,.7,.3,1)_forwards]" />
  );
}
