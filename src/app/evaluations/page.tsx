import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";

export const metadata: Metadata = {
  title: "Evaluations",
};

const EVAL_SUITES = [
  {
    name: "JSON Schema Adherence",
    cases: 40,
    metric: "Exact structural match",
    status: "Placeholder",
  },
  {
    name: "RAG Faithfulness & Grounding",
    cases: 25,
    metric: "Citation accuracy",
    status: "Placeholder",
  },
  {
    name: "Latency & Cost Budget",
    cases: 15,
    metric: "P95 < 1800ms",
    status: "Placeholder",
  },
];

export default function EvaluationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Evaluations"
        description="Benchmark suites, grading rubrics, and regression tracking across prompt versions."
        badge="route: /evaluations"
      />

      <div className="space-y-3">
        {EVAL_SUITES.map((suite) => (
          <div
            key={suite.name}
            className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-surface p-5 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <h2 className="font-medium text-foreground">{suite.name}</h2>
              <p className="text-xs text-muted-foreground">
                {suite.cases} test cases · Target: {suite.metric}
              </p>
            </div>
            <StatusBadge label={suite.status} variant="neutral" />
          </div>
        ))}
      </div>
    </div>
  );
}
