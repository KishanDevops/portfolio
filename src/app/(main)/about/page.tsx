import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About & Experience",
  description:
    "Learn about Kishan Lokhil's DevOps experience, cloud infrastructure work, CI/CD automation, platform engineering, reliability, and security skills.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About & Experience | Kishan Lokhil",
    description:
      "DevOps experience, cloud infrastructure, CI/CD automation, platform engineering, reliability, and security skills.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return <About />;
}
