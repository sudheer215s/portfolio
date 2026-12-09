export interface SideProject {
  /** Card title. */
  title: string;
  /** One or two sentences on what the project does. */
  description: string;
  /** Main language, shown in the grey line under the description. */
  language?: string;
  /** GitHub star count. Leave it out to hide the count. */
  stars?: number;
  /**
   * Where the title links: a site path ("/projects/my-project") or a full URL.
   * Leave it out while the card is a placeholder — the title then renders as
   * plain text, so visitors never land on a missing page.
   */
  href?: string;
  /** Source repository, shown as [code]. */
  code?: string;
  /** Live site or demo, shown as [website]. */
  website?: string;
}

// Cards on the Projects page (/side-projects).
export const SIDE_PROJECTS: SideProject[] = [
  {
    title: "toolism",
    description:
      "Co-created with Rakesh Singh. Measures and trims the tokens agents re-send in tool and MCP schemas, verifies the slimmed schema accepts the same calls, and gates PRs on a token budget in CI.",
    language: "Python",
    href: "https://github.com/rakeshnitb23/toolism",
    code: "https://github.com/rakeshnitb23/toolism",
    website: "https://pypi.org/project/toolism/",
  },
  {
    title: "TranslateLive",
    description:
      "Real-time voice translation under a hard latency budget. Deepgram STT, GPT translation, and TTS, under 3 seconds, on FastAPI and Kubernetes.",
    language: "Python",
    href: "/projects/translatelive",
    code: "https://github.com/sudheer215s/TranslateLive",
  },
  {
    title: "Opfence",
    description:
      "Early development. A Go proxy that checks every cloud-API and MCP call an AI coding agent makes, then allows it, asks a human, or blocks it.",
    language: "Go",
  },
  {
    title: "Distributed Social Backend",
    description:
      "Five NestJS services over gRPC, a Kafka transactional outbox, Redis fan-out timelines, and Elasticsearch search.",
    language: "TypeScript",
    href: "/projects/distributed-social",
    code: "https://github.com/sudheer215s/social-backend",
  },
  {
    title: "ClauseNotebook",
    description:
      "Citation-grounded copilot for public 3GPP specs. Provenance-first ingestion: versioned JSON manifest, SHA-256, idempotent CLI.",
    language: "Python",
    href: "/projects/clausenotebook",
  },
];
