import { PERSON } from "@/lib/site";

export type SocialType = "email" | "linkedin" | "x" | "github";

export interface HomeProject {
  title: string;
  /** One or two lines; the card clamps it to two. */
  summary: string;
  /** Internal project page (/projects/slug) or an external URL. */
  href: string;
  github: string;
}

export interface HomeSocial {
  type: SocialType;
  label: string;
  href: string;
}

export interface HomeContent {
  name: string;
  /**
   * Path under /public. Until the file exists, the page shows initials
   * in its place.
   */
  photo: string;
  /** 3–5 short paragraphs. Inline links use markdown syntax: [text](/path). */
  bio: string[];
  /** Exactly two. The rest of the work lives on /projects. */
  projects: [HomeProject, HomeProject];
  email: string;
  linkedinDm: string;
  /** Omit when there is no X account. */
  xDm?: string;
  /** Shown in this order in the footer. */
  socials: HomeSocial[];
}

// Everything the homepage says lives here.
export const home: HomeContent = {
  name: PERSON.name,
  photo: "/images/sudheer.jpg",
  bio: [
    "I'm an AI engineer in Bengaluru. I build the production layer of AI-powered products: retrieval that can cite a source, evals that gate every release, and systems that refuse when the evidence isn't there.",
    "I'm an AI Engineer at C-DOT, India's national telecom R&D lab. There I built SpecAnchor, a compliance Q&A system over 3GPP standards that answers only with clause-level citations a reviewer can check, or abstains. Hybrid retrieval in PostgreSQL (pgvector + BM25, reranked) reaches 92% recall@5, answers hold 94% citation faithfulness, and every release passes eval gates and a 30+ case adversarial suite.",
    "I also own the backend for national subscriber routing: 500M+ subscribers, millions of real-time lookups a day at p99 under 1 s, and a PostgreSQL cluster I set up with automatic failover at 99.99% uptime.",
    "In the open, I co-created [toolism](https://github.com/rakeshnitb23/toolism), a Python library and CLI that trims the tokens agents re-send in tool and MCP schemas, and I shipped [TranslateLive](/projects/translatelive), a voice pipeline that stays under three seconds. I studied computer science at NIT Bhopal. If you're hiring for an AI / LLM role, [get in touch](/contact).",
  ],
  projects: [
    {
      title: "toolism",
      summary:
        "Co-created with Rakesh Singh: measures and trims the tokens agents re-send in tool and MCP schemas, and checks the slimmed schema accepts the same calls. On PyPI.",
      href: "https://github.com/rakeshnitb23/toolism",
      github: "https://github.com/rakeshnitb23/toolism",
    },
    {
      title: "TranslateLive",
      summary:
        "Real-time voice translation. Deepgram, GPT, and TTS in one pipeline, under 3 seconds, with 10+ concurrent sessions.",
      href: "/projects/translatelive",
      github: "https://github.com/sudheer215s/TranslateLive",
    },
  ],
  email: PERSON.email,
  linkedinDm: PERSON.linkedin,
  socials: [
    { type: "email", label: PERSON.email, href: `mailto:${PERSON.email}` },
    { type: "linkedin", label: PERSON.linkedinHandle, href: PERSON.linkedin },
    { type: "github", label: PERSON.githubHandle, href: PERSON.github },
  ],
};
