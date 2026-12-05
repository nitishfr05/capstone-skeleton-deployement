"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SPEC_ROUTES } from "@/lib/navigation";
import { NavIcon } from "@/components/nav/nav-icons";

interface SidebarNavProps {
  appName: string;
  appEnv: string;
}

export function SidebarNav({ appName, appEnv }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:border-r md:border-border md:bg-surface">
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-foreground">
            N
          </span>
          <span className="truncate text-sm">{appName}</span>
        </Link>
        <span className="rounded-full border border-border bg-surface-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {appEnv}
        </span>
      </div>

      <nav aria-label="Primary navigation" className="flex-1 space-y-1 p-3">
        {SPEC_ROUTES.map((route) => {
          const isActive =
            route.href === "/"
              ? pathname === "/"
              : pathname === route.href || pathname.startsWith(`${route.href}/`);

          return (
            <Link
              key={route.href}
              href={route.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent-muted text-accent"
                  : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
              }`}
            >
              <NavIcon name={route.icon} />
              <span className="truncate">{route.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-md bg-surface-muted p-3 text-xs text-muted-foreground">
          <p className="font-medium text-foreground">Phase: Foundations</p>
          <p className="mt-0.5">Server Components by default</p>
        </div>
      </div>
    </aside>
  );
}
