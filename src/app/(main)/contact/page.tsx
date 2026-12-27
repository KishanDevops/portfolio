import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact Kishan Lokhil",
  description:
    "Contact Kishan Lokhil about DevOps engineering, cloud infrastructure, CI/CD automation, SRE, platform engineering, or DevSecOps opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Kishan Lokhil",
    description:
      "Get in touch about DevOps, SRE, platform engineering, cloud infrastructure, and DevSecOps opportunities.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return <Contact />;
}
