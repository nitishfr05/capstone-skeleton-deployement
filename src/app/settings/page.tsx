import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getEnvStatusList } from "@/lib/env";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";

export const metadata: Metadata = {
  title: "Settings",
};

async function EnvStatusSection() {
  await connection();
  const envVars = getEnvStatusList();

  return (
    <section aria-label="Environment variables" className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold text-foreground">Environment Variable Structure</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Defined in <code className="font-mono">.env.example</code> and configured per deployment environment in Vercel.
        </p>
      </div>

      <div className="divide-y divide-border">
        {envVars.map((envVar) => (
          <div
            key={envVar.key}
            className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <code className="font-mono text-xs font-semibold text-foreground">
                  {envVar.key}
                </code>
                <span className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted-foreground">
                  {envVar.scope}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{envVar.description}</p>
            </div>

            <div className="shrink-0">
              <StatusBadge
                label={envVar.configured ? "Configured" : "Not set"}
                variant={envVar.configured ? "success" : "neutral"}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings & Environment"
        description="Server-side environment variable readiness check. Secret values are never serialized or exposed to the browser."
        badge="route: /settings"
      />

      <Suspense
        fallback={
          <div className="rounded-lg border border-border bg-surface p-5 text-sm text-muted-foreground">
            Inspecting server environment configuration...
          </div>
        }
      >
        <EnvStatusSection />
      </Suspense>
    </div>
  );
}
