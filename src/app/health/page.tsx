import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { getHealthReport } from "@/lib/health";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { RefreshHealthButton } from "@/components/health/refresh-button";

export const metadata: Metadata = {
  title: "System Health",
};

async function HealthDiagnostics() {
  await connection();
  const report = await getHealthReport();

  return (
    <>
      <section aria-label="Health summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Overall Status</p>
          <div className="mt-2">
            <StatusBadge
              label={report.status === "healthy" ? "Healthy" : "Degraded"}
              variant={report.status === "healthy" ? "success" : "warning"}
            />
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Upstream Latency</p>
          <p className="mt-2 font-mono text-xl font-semibold text-foreground">
            {report.upstream.latencyMs} ms
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Runtime / Region</p>
          <p className="mt-2 font-mono text-sm font-semibold text-foreground">
            {report.app.nodeVersion} · {report.app.region}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-xs text-muted-foreground">Environment Keys</p>
          <p className="mt-2 font-mono text-xl font-semibold text-foreground">
            {report.envSummary.configured} / {report.envSummary.total}
          </p>
        </div>
      </section>

      <section aria-label="Upstream fetch result" className="rounded-lg border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Fetched Upstream Check</h2>
            <p className="mt-0.5 break-all font-mono text-xs text-muted-foreground">
              GET {report.upstream.url}
            </p>
          </div>
          <StatusBadge
            label={
              report.upstream.statusCode
                ? `HTTP ${report.upstream.statusCode}`
                : "Network error"
            }
            variant={report.upstream.ok ? "success" : "warning"}
          />
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Live Response Payload</p>
          <blockquote className="break-words rounded-md border border-border bg-surface-muted p-3 font-mono text-xs text-foreground">
            {report.upstream.payload}
          </blockquote>
        </div>
      </section>

      <section aria-label="Raw health report JSON" className="rounded-lg border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-foreground">JSON Telemetry Snapshot</h2>
          <span className="font-mono text-xs text-muted-foreground">
            Also available at <code className="text-foreground">/api/health</code>
          </span>
        </div>
        <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-surface-muted p-4 font-mono text-xs text-foreground">
          {JSON.stringify(report, null, 2)}
        </pre>
      </section>
    </>
  );
}

export default function HealthPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="System Health"
        description="Dynamic Server Component that fetches live upstream status and runtime telemetry on every request."
        badge="route: /health"
        actions={<RefreshHealthButton />}
      />

      <Suspense
        fallback={
          <div className="rounded-lg border border-border bg-surface p-5 text-sm text-muted-foreground">
            Running live server health diagnostics...
          </div>
        }
      >
        <HealthDiagnostics />
      </Suspense>
    </div>
  );
}
