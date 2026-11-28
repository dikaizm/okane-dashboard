import { Suspense } from "react";
import { logout } from "@/app/actions";
import { MobileBar, MobileNav, Nav, NavLinks } from "./nav";

// Navigations wait for the real page (~100–150 ms) instead of flashing a loading fallback: React keeps a shown
// fallback for ≥300 ms, which made every click slower. Links show a pending state for instant feedback.
export const instant = false;

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <Suspense fallback={<MobileBar />}>
        <MobileNav />
      </Suspense>
      <aside className="hidden border-r border-border bg-card p-3 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:overflow-y-auto">
        <div className="mb-3 px-2.5 text-sm font-semibold tracking-tight">Okane Factory</div>
        <Suspense fallback={<NavLinks path="" />}>
          <Nav />
        </Suspense>
        <form action={logout} className="mt-auto pt-4">
          <button className="px-2.5 text-xs text-muted hover:text-foreground">Sign out</button>
        </form>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
    </div>
  );
}
