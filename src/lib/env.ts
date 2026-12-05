export interface EnvVarStatus {
  key: string;
  scope: "public" | "server";
  configured: boolean;
  description: string;
}

export function getPublicAppConfig() {
  return {
    appName: process.env.NEXT_PUBLIC_APP_NAME || "Nexus AI Studio",
    appEnv:
      process.env.VERCEL_ENV ||
      process.env.NEXT_PUBLIC_APP_ENV ||
      process.env.NODE_ENV ||
      "development",
  };
}

/**
 * Inspects environment variable presence on the server without ever
 * returning or serializing secret values.
 */
export function getEnvStatusList(): EnvVarStatus[] {
  return [
    {
      key: "NEXT_PUBLIC_APP_NAME",
      scope: "public",
      configured: Boolean(process.env.NEXT_PUBLIC_APP_NAME),
      description: "Display name rendered in the shell and metadata.",
    },
    {
      key: "NEXT_PUBLIC_APP_ENV",
      scope: "public",
      configured: Boolean(process.env.NEXT_PUBLIC_APP_ENV || process.env.VERCEL_ENV),
      description: "Active deployment environment label (development, preview, production).",
    },
    {
      key: "OPENAI_API_KEY",
      scope: "server",
      configured: Boolean(process.env.OPENAI_API_KEY),
      description: "Server-only credential for OpenAI model inference.",
    },
    {
      key: "ANTHROPIC_API_KEY",
      scope: "server",
      configured: Boolean(process.env.ANTHROPIC_API_KEY),
      description: "Server-only credential for Anthropic Claude models.",
    },
    {
      key: "GEMINI_API_KEY",
      scope: "server",
      configured: Boolean(process.env.GEMINI_API_KEY),
      description: "Server-only credential for Google Gemini models.",
    },
    {
      key: "HEALTH_CHECK_URL",
      scope: "server",
      configured: Boolean(process.env.HEALTH_CHECK_URL),
      description: "Optional upstream endpoint probed by the /health diagnostics page.",
    },
  ];
}
