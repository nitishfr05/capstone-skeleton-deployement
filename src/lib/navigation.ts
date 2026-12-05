export type NavIconName =
  | "overview"
  | "workspace"
  | "models"
  | "evaluations"
  | "datasets"
  | "settings"
  | "health";

export interface SpecRoute {
  href: string;
  label: string;
  shortLabel: string;
  description: string;
  icon: NavIconName;
  phase: "Foundations" | "Core Build";
}

export const SPEC_ROUTES: SpecRoute[] = [
  {
    href: "/",
    label: "Overview",
    shortLabel: "Overview",
    description: "Capstone dashboard, spec map, and deployment readiness.",
    icon: "overview",
    phase: "Foundations",
  },
  {
    href: "/workspace",
    label: "Prompt Workspace",
    shortLabel: "Workspace",
    description: "Interactive prompt engineering, system instructions, and streaming.",
    icon: "workspace",
    phase: "Core Build",
  },
  {
    href: "/models",
    label: "Models & Providers",
    shortLabel: "Models",
    description: "Model registry, context limits, and provider routing.",
    icon: "models",
    phase: "Core Build",
  },
  {
    href: "/evaluations",
    label: "Evaluations",
    shortLabel: "Evals",
    description: "Automated eval suites, rubrics, and regression benchmarks.",
    icon: "evaluations",
    phase: "Core Build",
  },
  {
    href: "/datasets",
    label: "Datasets & Knowledge",
    shortLabel: "Datasets",
    description: "Knowledge bases, chunking pipelines, and RAG indexing.",
    icon: "datasets",
    phase: "Core Build",
  },
  {
    href: "/settings",
    label: "Settings",
    shortLabel: "Settings",
    description: "Workspace preferences and server environment readiness.",
    icon: "settings",
    phase: "Foundations",
  },
  {
    href: "/health",
    label: "System Health",
    shortLabel: "Health",
    description: "Live server-fetched diagnostics and runtime telemetry.",
    icon: "health",
    phase: "Foundations",
  },
];
