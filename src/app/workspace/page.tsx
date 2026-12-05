import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { PromptPlaygroundPlaceholder } from "@/components/workspace/prompt-playground-placeholder";

export const metadata: Metadata = {
  title: "Prompt Workspace",
};

export default function WorkspacePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Prompt Workspace"
        description="Interactive prompt authoring and model comparison surface. Uses a minimal Client Component boundary for form state."
        badge="route: /workspace"
      />
      <PromptPlaygroundPlaceholder />
    </div>
  );
}
