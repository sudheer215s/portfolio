// Production domain. Override with NEXT_PUBLIC_SITE_URL (e.g. after moving to a custom domain).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-henna-psi-85.vercel.app";

export const SITE_NAME = "Sudheer Singh";

export const SITE_TITLE = "Sudheer Singh — AI Engineer (RAG, LLM Evals, Agent Guardrails)";

export const SITE_DESCRIPTION =
  "Sudheer Singh is an AI engineer in Bengaluru building citation-grounded RAG, LLM evals and agent guardrails, with 3+ years on India's national telecom backends at C-DOT (99.99% uptime, 40% faster lookups).";

export const PERSON = {
  name: "Sudheer Singh",
  email: "singhsudheer215@gmail.com",
  jobTitle: "AI Engineer",
  location: "Bengaluru, India",
  locality: "Bengaluru",
  github: "https://github.com/sudheer215s",
  githubHandle: "sudheer215s",
  linkedin: "https://linkedin.com/in/sudheer-singh-975889195",
  linkedinHandle: "sudheer-singh-975889195",
  employer: "C-DOT",
  alumniOf: "Maulana Azad National Institute of Technology (MANIT), Bhopal",
};

/** Buttondown embed form for https://buttondown.com/sudheers. The API key stays off the site. */
export const NEWSLETTER_ACTION = "https://buttondown.com/api/emails/embed-subscribe/sudheers";

export function personId() {
  return `${SITE_URL}/#person`;
}

export function absoluteUrl(pathname: string) {
  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
