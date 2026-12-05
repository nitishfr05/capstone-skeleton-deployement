import Link from "next/link";
import { SPEC_ROUTES } from "@/lib/navigation";
import { getPublicAppConfig, getEnvStatusList } from "@/lib/env";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { NavIcon } from "@/components/nav/nav-icons";

export default function OverviewPage() {
  const { appName, appEnv } = getPublicAppConfig();
  const envVars = getEnvStatusList();
  const configuredCount = envVars.filter((item) => item.configured).length;

  return (
    <div className="space-y-8">
      <PageHeader
        title={appName}
        description="Foundations skeleton for an AI engineering workbench. Every screen from the specification is routed, responsive at 375px and 1280px, and built with Server Components by default."
        badge={`env: ${appEnv}`}
        actions={
          <Link
            href="/health"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            <NavIcon name="health" />
            <span>Check System Health</span>
          </Link>
        }
      />

      <section aria-label="Architecture summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Routed Screens
          </p>
          <p className="mt-2 text-2xl font-semibold text-foreground">{SPEC_ROUTES.length}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            All spec routes active under App Router
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Rendering Strategy
          </p>
          <p className="mt-2 text-2xl font-semibold text-foreground">Server-First</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Client Components isolated to nav &amp; interactive controls
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-5 sm:col-span-2 lg:col-span-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Env Variables
          </p>
          <p className="mt-2 text-2xl font-semibold text-foreground">
            {configuredCount} / {envVars.length}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Checked server-side with zero secrets in repo
          </p>
        </div>
      </section>

      <section aria-label="Application screens" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Spec Screen Directory</h2>
          <span className="text-xs text-muted-foreground">Click any screen to inspect route</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SPEC_ROUTES.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-colors hover:border-border-strong hover:bg-surface-elevated"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-foreground">
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent-muted text-accent">
                      <NavIcon name={route.icon} />
                    </span>
                    <h3 className="font-medium group-hover:text-accent">{route.label}</h3>
                  </div>
                  <StatusBadge
                    label={route.phase}
                    variant={route.phase === "Foundations" ? "success" : "accent"}
                  />
                </div>
                <p className="text-sm text-muted-foreground">{route.description}</p>
              </div>
              <p className="mt-4 font-mono text-xs text-muted-foreground">{route.href}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
