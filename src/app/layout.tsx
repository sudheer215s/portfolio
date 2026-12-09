import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/json-ld";
import { PERSON, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, personId } from "@/lib/site";
import { DOMAINS } from "@/data/technical-expertise";

// One reading face for the whole site, including the menu. Weight 400 is the
// text; 500 and 600 stay available for the few labels that are heavier.
// Self-hosted copies of the Google Fonts files (latin subset, variable weight):
// next/font/google fails to build when Google returns its newer /l/font URLs.
const lora = localFont({
  src: "./fonts/lora-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-lora",
  adjustFontFallback: "Times New Roman",
});

// Code and small labels only. The first screen does not use it, so it is not preloaded.
const robotoMono = localFont({
  src: "./fonts/roboto-mono-latin.woff2",
  weight: "100 700",
  display: "swap",
  preload: false,
  variable: "--font-roboto-mono",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: `${SITE_NAME} Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const knowsAbout = Array.from(
  new Set(DOMAINS.flatMap((d) => d.techs.map((t) => t.label)))
);

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": personId(),
  name: PERSON.name,
  url: SITE_URL,
  email: `mailto:${PERSON.email}`,
  jobTitle: PERSON.jobTitle,
  worksFor: {
    "@type": "Organization",
    name: PERSON.employer,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: PERSON.locality,
    addressCountry: "IN",
  },
  sameAs: [PERSON.github, PERSON.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PERSON.alumniOf,
  },
  knowsAbout,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // next-themes sets the theme class on <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd data={personJsonLd} />
      </head>
      <body
        className={`${lora.variable} ${robotoMono.variable} antialiased font-sans flex flex-col min-h-screen`}
      >
        {/* The homepage (app/page.tsx) brings its own header and footer; every
            other page gets the docs chrome from app/(site)/layout.tsx. */}
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
