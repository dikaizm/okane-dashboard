"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logout } from "@/app/actions";
import { LinkPending } from "@/components/link-pending";
import { Brand } from "@/components/stelar-logo";

const NAV: { label: string; href?: string; children?: { label: string; href: string }[] }[] = [
  { label: "Overview", href: "/" },
  {
    label: "Discovery",
    children: [
      { label: "Publication Intelligence", href: "/discovery/publications" },
      { label: "Website Intelligence", href: "/discovery/websites" },
      { label: "Demand Intelligence", href: "/discovery/demand" },
    ],
  },
  { label: "Prospects", href: "/prospects" },
  { label: "Companies", href: "/companies" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Contacts", href: "/contacts" },
  { label: "Outreach", href: "/outreach" },
  { label: "Automation", href: "/automation" },
  { label: "Settings", href: "/settings" },
];

export const Nav = () => <NavLinks path={usePathname()} />;

/** Vertical nav list; rendered with path="" as the static Suspense fallback. */
export function NavLinks({ path }: { path: string }) {
  const item = (label: string, href: string, indent = false) => {
    const active = href === "/" ? path === "/" : path.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`block rounded-md px-2.5 py-2 text-sm lg:py-1.5 ${indent ? "pl-5" : ""} ${
          active ? "bg-accent/10 font-medium text-accent" : "text-muted hover:text-foreground has-[[data-pending]]:bg-accent/10 has-[[data-pending]]:text-accent"
        }`}
      >
        {label}
        <LinkPending />
      </Link>
    );
  };
  return (
    <nav className="flex flex-col gap-0.5">
      {NAV.map((n) =>
        n.children ? (
          <div key={n.label}>
            <div className="px-2.5 pt-3 pb-1 text-xs font-medium uppercase tracking-wide text-muted">{n.label}</div>
            {n.children.map((c) => item(c.label, c.href, true))}
          </div>
        ) : (
          item(n.label, n.href!)
        ),
      )}
    </nav>
  );
}

const FLAT: { label: string; href: string }[] = NAV.flatMap((n) => n.children ?? [{ label: n.label, href: n.href! }]);
const current = (path: string) => FLAT.find((n) => (n.href === "/" ? path === "/" : path.startsWith(n.href)))?.label;

/** Phone/tablet-portrait header: brand + current section, menu button opens the full nav (closes on navigation). */
export function MobileNav() {
  const path = usePathname();
  // The menu remembers the path it was opened on, so it closes by itself once a navigation commits —
  // links stay mounted meanwhile and can show their pending state.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  return <MobileBar open={open} onToggle={() => setOpenOn(open ? null : path)} section={current(path)}>
    {open && (
      <div id="mobile-nav" className="max-h-[calc(100dvh-3.25rem)] overflow-y-auto border-t border-border px-3 pb-4 pt-3"
        onClick={(e) => { // tapping the current page won't change the path: close directly
          const a = (e.target as HTMLElement).closest("a");
          if (a && a.origin === location.origin && a.pathname === path) setOpenOn(null);
        }}>
        <NavLinks path={path} />
        <form action={logout} className="mt-3 border-t border-border pt-3">
          <button className="w-full rounded-md px-2.5 py-2 text-left text-sm text-muted hover:text-foreground">Sign out</button>
        </form>
        <Brand className="mt-3 border-t border-border px-2.5 pt-3" />
      </div>
    )}
  </MobileBar>;
}

export function MobileBar({ open = false, onToggle, section, children }: {
  open?: boolean; onToggle?: () => void; section?: string; children?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card lg:hidden">
      <div className="flex h-13 items-center justify-between gap-3 px-4">
        <div className="min-w-0 truncate text-sm">
          <span className="font-semibold tracking-tight">Okane</span>
          {section && <span className="text-muted"> · {section}</span>}
        </div>
        <button type="button" onClick={onToggle} disabled={!onToggle} aria-expanded={open} aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"} className="-mr-2 grid size-10 place-items-center rounded-md hover:bg-background">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {children}
    </header>
  );
}
