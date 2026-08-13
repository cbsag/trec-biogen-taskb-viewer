export type BioEvidenceDoc = {
  slug: string;
  title: string;
  description: string;
  sections: Array<{
    heading: string;
    body: string[];
  }>;
};

export const docsPages: BioEvidenceDoc[] = [
  {
    slug: "introduction",
    title: "What is BioEvidence AI?",
    description:
      "The evidence-grounded biomedical QA product that keeps PubMed citations and process visibility attached to every answer.",
    sections: [
      {
        heading: "What it is",
        body: [
          "BioEvidence AI is a biomedical question-answering product designed for answers that can be inspected. It combines retrieval, evidence selection, answer generation, and citation control into one reviewable workflow.",
          "The public preview uses curated BioGen outputs today. The product shell is prepared for a live QA backend with accounts, rate limits, and user workspaces.",
        ],
      },
      {
        heading: "Why it exists",
        body: [
          "Biomedical answers are hard to trust when the source trail is hidden. BioEvidence keeps the question, retrieval process, answer text, and PubMed evidence connected so a reviewer can see why an answer was produced.",
        ],
      },
    ],
  },
  {
    slug: "how-it-works",
    title: "How it works",
    description:
      "BioEvidence turns a biomedical question into reformulated searches, ranked PubMed evidence, and cited answer sentences.",
    sections: [
      {
        heading: "Pipeline",
        body: [
          "The public preview follows the same product workflow the live system will use: question reformulation, common BM25 retrieval, sparse or dense path selection, reranking, citation selection, and answer generation.",
          "Each step is shown as a process trail so the reader can inspect what the system is doing without reading a full research report first.",
        ],
      },
      {
        heading: "Retrieval paths",
        body: [
          "BioEvidence supports sparse BM25-style retrieval and dense biomedical retrieval experiments. The preview lets users switch between saved configurations to compare how retrieval choices affect evidence and answers.",
        ],
      },
    ],
  },
  {
    slug: "citations",
    title: "Citation grounding",
    description:
      "How BioEvidence keeps answer sentences connected to PubMed-linked sources.",
    sections: [
      {
        heading: "Sentence-level citation markers",
        body: [
          "Citation markers appear next to the answer sentences they support. In the preview, those markers are generated with the answer text and become clickable after the sentence is complete.",
        ],
      },
      {
        heading: "Evidence drawer",
        body: [
          "The evidence drawer stays closed by default so the answer remains readable. A reviewer can expand it to inspect the PubMed IDs, supporting sentence references, and source snippets.",
        ],
      },
    ],
  },
  {
    slug: "public-preview",
    title: "Public preview",
    description:
      "What the current BioEvidence product preview can and cannot do today.",
    sections: [
      {
        heading: "Available now",
        body: [
          "The preview supports curated biomedical questions, saved answer outputs, switchable system configurations, typed answer generation, process visibility, and PubMed-linked evidence.",
        ],
      },
      {
        heading: "Backend scope",
        body: [
          "Live retrieval, live generation, account creation, saved workspaces, user history, and API access will be connected in the backend pass.",
        ],
      },
    ],
  },
  {
    slug: "roadmap",
    title: "Roadmap",
    description:
      "Planned product work for the live BioEvidence AI system.",
    sections: [
      {
        heading: "Near term",
        body: [
          "The next product pass will connect account state, request access workflow, saved user profiles, and controlled usage limits.",
          "The live QA backend will run on a rate-limited retrieval and generation service while keeping the same visible answer and evidence workflow.",
        ],
      },
      {
        heading: "Later",
        body: [
          "Planned additions include API keys, organization workspaces, saved questions, answer history, and additional thesis systems after defense and publication.",
        ],
      },
    ],
  },
  {
    slug: "faq",
    title: "FAQ",
    description:
      "Short answers about BioEvidence AI, the public preview, and the upcoming live system.",
    sections: [
      {
        heading: "Is this clinical advice?",
        body: [
          "No. BioEvidence AI is a research and product preview for evidence-grounded biomedical QA. It should not be used as medical diagnosis or treatment guidance.",
        ],
      },
      {
        heading: "Can users create accounts today?",
        body: [
          "The account screens define the intended private beta workspace. Authentication, profiles, saved history, and live usage limits will be connected in a later backend pass.",
        ],
      },
      {
        heading: "Why show TREC BioGen results?",
        body: [
          "The shared-task results provide public evaluation context. They are not the whole product, but they explain where the current preview data came from.",
        ],
      },
    ],
  },
];

export function getDocPage(slug: string): BioEvidenceDoc | undefined {
  return docsPages.find((page) => page.slug === slug);
}
