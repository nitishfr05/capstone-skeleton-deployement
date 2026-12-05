import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";

export const metadata: Metadata = {
  title: "Datasets & Knowledge",
};

const DATASETS = [
  {
    name: "Product Documentation Corpus",
    records: "0 chunks indexed",
    pipeline: "Markdown splitter (512 tokens)",
    state: "Awaiting ingestion",
  },
  {
    name: "Golden Eval Prompts",
    records: "0 examples",
    pipeline: "JSONL dataset loader",
    state: "Awaiting ingestion",
  },
];

export default function DatasetsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Datasets & Knowledge"
        description="Manage retrieval-augmented generation sources, chunking strategies, and golden evaluation sets."
        badge="route: /datasets"
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {DATASETS.map((dataset) => (
          <div key={dataset.name} className="rounded-lg border border-border bg-surface p-5">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-medium text-foreground">{dataset.name}</h2>
              <StatusBadge label={dataset.state} variant="warning" />
            </div>
            <dl className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Pipeline</dt>
                <dd className="font-mono text-foreground">{dataset.pipeline}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Volume</dt>
                <dd className="font-mono text-foreground">{dataset.records}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
