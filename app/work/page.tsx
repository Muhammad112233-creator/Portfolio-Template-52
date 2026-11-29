import type { Metadata } from "next";
import Link from "next/link";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import { PageMotion } from "@/components/SiteChrome";
import { projects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Selected identity, campaign and editorial projects by Mira Vale.",
};

export default function WorkPage() {
  return (
    <PageMotion className="work-motion">
      <main className="work-page">
        <h1 className="sr-only">Selected work, 2022 to 2026</h1>
        <ProjectsCarousel projects={projects} />
        <nav className="sr-only" aria-label="Project index">
          <ul>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`}>{project.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </PageMotion>
  );
}
