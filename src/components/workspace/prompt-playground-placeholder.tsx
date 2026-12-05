"use client";

import { useState } from "react";

const PLACEHOLDER_MODELS = [
  "gemini-2.5-flash",
  "claude-sonnet-4",
  "gpt-4o-mini",
];

export function PromptPlaygroundPlaceholder() {
  const [selectedModel, setSelectedModel] = useState(PLACEHOLDER_MODELS[0]);
  const [temperature, setTemperature] = useState("0.3");
  const [prompt, setPrompt] = useState(
    "Summarize the key architectural trade-offs between Server Components and Client Components in Next.js App Router."
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-lg border border-border bg-surface p-5 lg:col-span-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <label htmlFor="model-select" className="block text-xs font-medium text-muted-foreground">
              Model
            </label>
            <select
              id="model-select"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground sm:w-52"
            >
              {PLACEHOLDER_MODELS.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="temp-range" className="block text-xs font-medium text-muted-foreground">
              Temperature: <span className="font-mono text-foreground">{temperature}</span>
            </label>
            <input
              id="temp-range"
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
              className="w-full accent-accent sm:w-44"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="prompt-input" className="block text-xs font-medium text-muted-foreground">
            Prompt Input (Placeholder)
          </label>
          <textarea
            id="prompt-input"
            rows={6}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full rounded-md border border-border bg-background p-3 text-sm text-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-muted-foreground">
            Inference streaming will be wired in Phase 3 (Core Build).
          </p>
          <button
            type="button"
            disabled
            className="cursor-not-allowed rounded-md bg-accent/50 px-4 py-2 text-sm font-medium text-accent-foreground"
          >
            Run Prompt (Phase 3)
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-dashed border-border-strong bg-surface p-5 lg:col-span-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Response Stream</h2>
            <span className="font-mono text-xs text-muted-foreground">{selectedModel}</span>
          </div>
          <div className="rounded-md bg-surface-muted p-4 text-sm text-muted-foreground">
            <p className="font-mono text-xs uppercase tracking-wider text-foreground">
              Awaiting Provider Integration
            </p>
            <p className="mt-2 leading-relaxed">
              This panel will stream token output, latency metrics, and token usage for{" "}
              <span className="font-mono text-foreground">{selectedModel}</span> at temperature{" "}
              <span className="font-mono text-foreground">{temperature}</span>.
            </p>
          </div>
        </div>
        <div className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">
          Client boundary isolated to <code className="font-mono">PromptPlaygroundPlaceholder</code>.
        </div>
      </div>
    </div>
  );
}
