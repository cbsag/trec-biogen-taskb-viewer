import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AccountConsole } from "@/components/account-console";
import { requireAccount } from "@/lib/account";

export const metadata: Metadata = {
  title: "Account",
  description: "BioEvidence AI account workspace shell.",
};

export default async function AccountPage() {
  const { counts, profile } = await requireAccount("/account");

  return (
    <AccountConsole
      active="/account"
      title="Workspace overview"
      description="The private beta workspace layout for saved questions, profiles, usage limits, and API access."
      profile={profile}
    >
      <div className="account-card-grid">
        <article>
          <span>Status</span>
          <strong>{profile.access_status}</strong>
          <p>
            Approved users will get access to the live QA backend when it is
            connected.
          </p>
        </article>
        <article>
          <span>Saved questions</span>
          <strong>{counts.savedQuestions}</strong>
          <p>Question history will appear after live QA is connected.</p>
        </article>
        <article>
          <span>API access</span>
          <strong>Not issued</strong>
          <p>API keys will be managed from the usage page.</p>
        </article>
      </div>
      <Link className="account-next" href="/account/profile">
        Continue to profile
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </AccountConsole>
  );
}
