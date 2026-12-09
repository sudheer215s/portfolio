export interface BlogPost {
  /** Title shown in the archive list. */
  title: string;
  /** Publish date as YYYY-MM-DD. Sets the year group and the sort order. */
  date: string;
  /** Primary category. Each distinct value becomes a filter pill on /blogs. */
  category: string;
  /** Topic tags, rendered as #tag under the title. */
  tags: string[];
  /** A short overview shown under the title. Leave it out to show only the title. */
  summary?: string;
  /** Platforms the post is published on. Each adds a "Read on <name>" link under the overview. */
  sources?: { name: string; href: string }[];
  /** "guide" marks a hands-on build guide: the overview shows as a TL;DR and `steps` as a numbered outline. */
  kind?: "guide";
  /** A build guide's steps, in order. */
  steps?: string[];
  /**
   * The post's main URL. An href marks the entry as a real post rather than a
   * placeholder, which site search relies on.
   */
  href?: string;
}

// Notes that live on this site. Dates are the note dates, not an external publication.
export const BLOGS: BlogPost[] = [
  {
    title: "Count progress, not steps: why agent doom loops aren't a model bug",
    date: "2026-10-16",
    category: "AI Systems",
    tags: ["agents", "llm", "reliability"],
    summary:
      "My agent found the answer on its 8th lookup. My step limit was 8. Why an agent's loop should be bounded by progress, not by a step count.",
    sources: [{ name: "LinkedIn", href: "https://www.linkedin.com/pulse/count-progress-steps-why-agent-doom-loops-arent-model-sudheer-singh-adzsc/" }],
    href: "https://www.linkedin.com/pulse/count-progress-steps-why-agent-doom-loops-arent-model-sudheer-singh-adzsc/",
  },
  {
    title: "Close enough is still wrong: why AI search needs hybrid search",
    date: "2026-10-11",
    category: "AI Systems",
    tags: ["rag", "hybrid-search", "retrieval"],
    summary:
      "I asked semantic search for spec section 5.3.2.2.4 and it returned 5.3.2. Why exact identifiers need keyword search next to vectors.",
    sources: [{ name: "LinkedIn", href: "https://www.linkedin.com/pulse/close-enough-still-wrong-why-ai-search-needs-hybrid-sudheer-singh-z4sec/" }],
    href: "https://www.linkedin.com/pulse/close-enough-still-wrong-why-ai-search-needs-hybrid-sudheer-singh-z4sec/",
  },
  {
    title: "Citations get checked, not trusted",
    date: "2026-03-01",
    category: "AI Systems",
    tags: ["rag", "3gpp", "citations"],
    summary:
      "ClauseNotebook starts at the document, not the chat box. A citation has to name a SHA-256 and a span. Stage 1 does not claim retrieval quality.",
    href: "/writing/citations-get-checked-not-trusted",
  },
  {
    title: "Abstention is the default path",
    date: "2026-03-01",
    category: "AI Systems",
    tags: ["rag", "abstention"],
    summary:
      "Until retrieval can say it does not have a clause, there is no assistant UI. A fluent guess is the failure mode.",
    href: "/writing/abstention-is-the-default-path",
  },
  {
    title: "Uptime is a personality",
    date: "2024-12-01",
    category: "Backend Engineering",
    tags: ["postgresql", "ha"],
    summary:
      "A dropped IMS/ENUM lookup is a call that never connects. 99.99% uptime on the Postgres cluster, with sub-30s recovery.",
    href: "/writing/uptime-is-a-personality",
  },
  {
    title: "Idempotency at the schema",
    date: "2025-11-01",
    category: "Distributed Systems",
    tags: ["kafka", "outbox"],
    summary:
      "Registration that is safe to repeat, and a transactional outbox so the database and the log do not disagree.",
    href: "/writing/idempotency-at-the-schema",
  },
];
