import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Kishan Lokhil",
        description:
          "Portfolio of Kishan Lokhil, DevOps Engineer focused on SRE, platform engineering, and DevSecOps.",
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Kishan Lokhil",
        url: SITE_URL,
        image: `${SITE_URL}/profile1.jpeg`,
        jobTitle: "DevOps Engineer",
        description:
          "DevOps Engineer focused on cloud infrastructure, SRE practices, platform engineering, DevSecOps, Kubernetes, and CI/CD automation.",
        address: {
          "@type": "PostalAddress",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        knowsAbout: [
          "DevOps",
          "Site reliability engineering",
          "Platform engineering",
          "DevSecOps",
          "Cloud infrastructure",
          "Kubernetes",
          "Docker",
          "CI/CD automation",
          "Infrastructure as code",
          "Monitoring and observability",
        ],
        sameAs: [
          "https://github.com/KishanDevops",
          "https://www.linkedin.com/in/kishan-lokhil/",
          "https://www.instagram.com/kishan.lokhil37/",
        ],
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: "Kishan Lokhil — DevOps Engineer Portfolio",
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
    </>
  );
}
