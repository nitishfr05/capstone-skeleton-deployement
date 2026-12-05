import { getPublicAppConfig, getEnvStatusList } from "@/lib/env";

export interface UpstreamCheckResult {
  url: string;
  ok: boolean;
  statusCode: number | null;
  latencyMs: number;
  payload: string;
}

export interface HealthReport {
  status: "healthy" | "degraded";
  timestamp: string;
  app: {
    name: string;
    environment: string;
    region: string;
    commitSha: string;
    nodeVersion: string;
    uptimeSeconds: number;
  };
  upstream: UpstreamCheckResult;
  envSummary: {
    total: number;
    configured: number;
  };
}

const DEFAULT_HEALTH_CHECK_URL = "https://api.github.com/zen";

async function probeUpstream(url: string): Promise<UpstreamCheckResult> {
  const startedAt = Date.now();
  try {
    const response = await fetch(url, {
      cache: "no-store",
      headers: {
        Accept: "application/json, text/plain;q=0.9",
        "User-Agent": "nexus-ai-studio-health-check",
      },
      signal: AbortSignal.timeout(4000),
    });

    const text = (await response.text()).trim();
    const latencyMs = Date.now() - startedAt;

    return {
      url,
      ok: response.ok,
      statusCode: response.status,
      latencyMs,
      payload: text.slice(0, 240) || "(empty response body)",
    };
  } catch (error) {
    const latencyMs = Date.now() - startedAt;
    const message = error instanceof Error ? error.message : "Unknown fetch error";

    return {
      url,
      ok: false,
      statusCode: null,
      latencyMs,
      payload: `Fetch failed: ${message}`,
    };
  }
}

export async function getHealthReport(): Promise<HealthReport> {
  const { appName, appEnv } = getPublicAppConfig();
  const envList = getEnvStatusList();
  const targetUrl = process.env.HEALTH_CHECK_URL || DEFAULT_HEALTH_CHECK_URL;
  const upstream = await probeUpstream(targetUrl);

  return {
    status: upstream.ok ? "healthy" : "degraded",
    timestamp: new Date().toISOString(),
    app: {
      name: appName,
      environment: appEnv,
      region: process.env.VERCEL_REGION || "local",
      commitSha: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
      nodeVersion: process.version,
      uptimeSeconds: Math.round(process.uptime()),
    },
    upstream,
    envSummary: {
      total: envList.length,
      configured: envList.filter((item) => item.configured).length,
    },
  };
}
