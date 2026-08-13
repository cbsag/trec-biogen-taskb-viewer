import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { BioEvidenceLogo } from "@/components/bioevidence-logo";
import { loadBioEvidenceSample } from "@/lib/bioevidence-sample";
import { officialResults } from "@/lib/results";

const productSteps = [
  {
    icon: Sparkles,
    title: "Question understanding",
    copy: "The system rewrites the biomedical question into complementary retrieval perspectives.",
  },
  {
    icon: Search,
    title: "Evidence retrieval",
    copy: "PubMed candidates are collected through lexical BM25 and sparse or dense retrieval paths.",
  },
  {
    icon: ShieldCheck,
    title: "Citation control",
    copy: "Answer sentences stay connected to the PubMed sources used to support them.",
  },
  {
    icon: FileText,
    title: "Inspectable output",
    copy: "The answer, process, and evidence trail stay visible for review instead of hiding behind a chat bubble.",
  },
];

const betaSurfaces = [
  "Saved question history",
  "User profiles and workspace settings",
  "Usage limits and API access controls",
  "Live retrieval endpoint for controlled QA",
];

export default function ProductHomePage() {
  const sample = loadBioEvidenceSample();
  const defaultTopic =
    sample.curated_topics_with_answers.find(
      (topic) => topic.id === sample.demo_defaults.topic_id,
    ) ?? sample.curated_topics_with_answers[0];
  const previewHref = `/preview?${new URLSearchParams({
    topic: defaultTopic.id,
    system: sample.demo_defaults.system_id,
  }).toString()}`;
  const denseWide = officialResults.find((result) => result.id === "D")!;
  const sparseWide = officialResults.find((result) => result.id === "E")!;

  return (
    <main className="product-site-home">
      <section className="product-landing">
        <div className="shell product-landing-inner">
          <div className="product-beta-pill">Private beta · public preview</div>
          <BioEvidenceLogo
            className="bio-logo-mark product-landing-logo"
            variant="wordmark"
          />
          <h1>BioEvidence AI</h1>
          <p className="product-landing-copy">
            Evidence-grounded biomedical question answering with transparent
            PubMed citations, process visibility, and workspace-ready review
            workflows.
          </p>

          <div className="product-landing-actions">
            <Link className="product-primary-action" href={previewHref}>
              <Search size={16} aria-hidden="true" />
              Try public preview
            </Link>
            <Link className="product-secondary-action" href="/docs">
              <BookOpen size={16} aria-hidden="true" />
              Read docs
            </Link>
          </div>

          <Link className="product-search-strip" href={previewHref}>
            <span aria-hidden="true">
              <Search size={17} />
            </span>
            <div>
              <small>Example question</small>
              <strong>{defaultTopic.question}</strong>
            </div>
            <em>
              Open preview
              <ArrowRight size={14} aria-hidden="true" />
            </em>
          </Link>

          <div className="product-signal-row" aria-label="Product status">
            <span>{sample.stats.saved_answers} saved preview answers</span>
            <span>{sample.stats.unique_pmids.toLocaleString()} PubMed IDs</span>
            <span>Live QA backend planned</span>
          </div>
        </div>
      </section>

      <section className="product-system-section" id="how-it-works">
        <div className="shell">
          <div className="product-section-heading">
            <span>How it works</span>
            <h2>Built for answers that can be inspected.</h2>
            <p>
              The current preview runs on curated outputs. The product surface
              is designed around the same retrieval, generation, and review
              workflow the live backend will support.
            </p>
          </div>

          <div className="product-step-grid">
            {productSteps.map((step) => {
              const StepIcon = step.icon;
              return (
                <article key={step.title}>
                  <StepIcon size={19} aria-hidden="true" />
                  <strong>{step.title}</strong>
                  <p>{step.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="product-beta-section">
        <div className="shell product-beta-grid">
          <div>
            <span>Private beta</span>
            <h2>Account pages are ready for the backend pass.</h2>
            <p>
              The frontend now includes sign in, access request, profile,
              usage, and settings surfaces. Authentication, saved history, and
              usage limits will connect in the backend pass.
            </p>
            <div className="product-landing-actions compact">
              <Link className="product-primary-action" href="/request-access">
                Request access
              </Link>
              <Link className="product-secondary-action" href="/account">
                View account shell
              </Link>
            </div>
          </div>
          <ul>
            {betaSurfaces.map((surface) => (
              <li key={surface}>
                <LockKeyhole size={15} aria-hidden="true" />
                <span>{surface}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="product-proof-section">
        <div className="shell">
          <div className="product-section-heading">
            <span>Evaluation signal</span>
            <h2>Public evaluation context stays available when people want depth.</h2>
          </div>
          <div className="product-proof-grid">
            <article>
              <strong>{denseWide.answerPrecision.toFixed(2)}</strong>
              <span>Best answer precision</span>
              <small>Official system D</small>
            </article>
            <article>
              <strong>{sparseWide.citationCoverage.toFixed(2)}</strong>
              <span>Best citation coverage</span>
              <small>Official system E</small>
            </article>
            <article>
              <strong>{sample.stats.selectable_systems}</strong>
              <span>Preview systems</span>
              <small>Submitted and thesis configurations</small>
            </article>
          </div>
          <Link className="product-inline-link" href="/results">
            Review shared-task results
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="product-docs-cta">
        <div className="shell">
          <div>
            <span>Documentation</span>
            <h2>Understand the product, the preview, and the roadmap.</h2>
          </div>
          <Link href="/docs">
            Open docs
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
