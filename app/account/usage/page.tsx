import type { Metadata } from "next";

import { AccountConsole } from "@/components/account-console";
import { requireAccount } from "@/lib/account";

export const metadata: Metadata = {
  title: "Usage",
  description: "BioEvidence AI usage and API access shell.",
};

export default async function AccountUsagePage() {
  const { counts, profile } = await requireAccount("/account/usage");
  const usageRows = [
    ["Preview searches", "Public preview", "No account required"],
    [
      "Live QA requests",
      profile.access_status === "approved" ? "Ready for backend" : "Pending approval",
      "Rate limited",
    ],
    ["API keys", "Not issued", "Private beta"],
    [ "Saved answers", String(counts.savedAnswers), "Workspace feature"],
    ["Usage events", String(counts.usageEvents), "Recorded after live QA"],
  ];

  return (
    <AccountConsole
      active="/account/usage"
      title="Usage and access"
      description="Usage limits, API keys, and saved answer activity for the private beta workspace."
      profile={profile}
    >
      <div className="account-table">
        {usageRows.map(([feature, status, note]) => (
          <div key={feature}>
            <strong>{feature}</strong>
            <span>{status}</span>
            <small>{note}</small>
          </div>
        ))}
      </div>
      <button className="account-disabled-action" type="button" disabled>
        Generate API key
      </button>
    </AccountConsole>
  );
}
