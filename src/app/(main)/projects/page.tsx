import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "DevOps & Platform Engineering Projects",
  description:
    "Explore Kishan Lokhil's hands-on projects in Docker, Kubernetes, CI/CD, Jenkins, AWS, cloud deployments, infrastructure automation, and application delivery.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "DevOps & Platform Engineering Projects | Kishan Lokhil",
    description:
      "Hands-on projects in containerization, CI/CD, cloud deployments, and infrastructure automation.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <section className="py-10 bg-gray-50 dark:bg-black transition-colors">
      <Projects />
    </section>
  );
}
