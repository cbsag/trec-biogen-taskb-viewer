import type { Metadata } from "next";

import { LiveQAWorkspace } from "@/components/live-qa-workspace";
import { requireAccount } from "@/lib/account";

export const metadata: Metadata = {
  title: "Ask",
  description: "Ask BioEvidence AI and watch the evidence pipeline update live.",
};

type AskPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function AskPage({ searchParams }: AskPageProps) {
  const params = await searchParams;
  const initialQuestion = firstValue(params.question).slice(0, 800);
  const { profile, supabase } = await requireAccount("/ask");
  const { data: jobs } = await supabase
    .from("qa_jobs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(8);
  const activeJob = jobs?.[0];
  const [eventsResult, sourcesResult] = activeJob
    ? await Promise.all([
        supabase
          .from("qa_events")
          .select("*")
          .eq("job_id", activeJob.id)
          .order("sequence", { ascending: true }),
        supabase
          .from("qa_sources")
          .select("*")
          .eq("job_id", activeJob.id)
          .order("created_at", { ascending: true }),
      ])
    : [{ data: [] }, { data: [] }];

  return (
    <main className="live-page">
      <div className="shell">
        <LiveQAWorkspace
          initialEvents={eventsResult.data ?? []}
          initialJobs={jobs ?? []}
          initialQuestion={initialQuestion}
          initialSources={sourcesResult.data ?? []}
          profileName={profile.full_name ?? profile.email}
        />
      </div>
    </main>
  );
}
