import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";

export const metadata: Metadata = {
  title: "Models & Providers",
};

const MODEL_REGISTRY = [
  {
    id: "gemini-2.5-flash",
    provider: "Google",
    contextWindow: "1M tokens",
    capabilities: "Text, Vision, Structured JSON",
    status: "Planned",
  },
  {
    id: "claude-sonnet-4",
    provider: "Anthropic",
    contextWindow: "200K tokens",
    capabilities: "Reasoning, Code, Tool Use",
    status: "Planned",
  },
  {
    id: "gpt-4o-mini",
    provider: "OpenAI",
    contextWindow: "128K tokens",
    capabilities: "Low-latency, Function Calling",
    status: "Planned",
  },
];

export default function ModelsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Models & Providers"
        description="Server-rendered registry of supported LLM providers, context windows, and routing fallbacks."
        badge="route: /models"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MODEL_REGISTRY.map((model) => (
          <div key={model.id} className="rounded-lg border border-border bg-surface p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-muted-foreground">{model.provider}</p>
                <h2 className="mt-0.5 font-mono text-base font-semibold text-foreground">
                  {model.id}
                </h2>
              </div>
              <StatusBadge label={model.status} variant="accent" />
            </div>

            <dl className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Context Window</dt>
                <dd className="font-mono text-foreground">{model.contextWindow}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Capabilities</dt>
                <dd className="text-right text-foreground">{model.capabilities}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
