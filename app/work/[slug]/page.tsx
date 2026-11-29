import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageMotion, SiteFooter } from "@/components/SiteChrome";
import { assetPath, nextProjectFor, projectBySlug, projects, ProjectImage } from "@/lib/site-data";

type PageProps = { params: Promise<{ slug: string }> };

type FrameProps = {
  image: ProjectImage;
  className?: string;
  priority?: boolean;
};

function ProjectFrame({ image, className = "", priority = false }: FrameProps) {
  return (
    <figure className={`project-frame fluid-image ${className}`} data-reveal>
      <img
        src={assetPath(image.src)}
        alt={image.alt}
        style={{ objectPosition: image.position || "center" }}
        data-parallax
        loading={priority ? "eager" : "lazy"}
      />
      <span className="project-frame-shade" aria-hidden="true" />
    </figure>
  );
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Selected Work" };
  return {
    title: project.title,
    description: `${project.discipline} for ${project.title}, ${project.year}. ${project.strapline}`,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = nextProjectFor(project.slug);
  const nextIndex = projects.findIndex((item) => item.slug === next.slug);

  return (
    <PageMotion className="project-motion">
      <main className="project-page" style={{ "--project-tone": project.tone } as React.CSSProperties}>
        <section className="project-hero" aria-labelledby="project-title">
          <img
            className="project-hero-image"
            src={assetPath(project.cover.src)}
            alt={project.cover.alt}
            style={{ objectPosition: project.cover.position || "center" }}
            data-parallax
            fetchPriority="high"
          />
          <div className="project-hero-overlay" aria-hidden="true" />
          <div className="project-title container">
            <p className="eyebrow project-hero-index" data-enter>Selected project <span>·</span> {String(index + 1).padStart(2, "0")}</p>
            <h1 id="project-title" data-enter>{project.title}</h1>
            <p className="project-strapline text-large" data-enter>{project.strapline}</p>
          </div>
          <div className="project-info container" data-enter>
            <p><span className="eyebrow">Discipline</span><span>{project.discipline}</span></p>
            <p><span className="eyebrow">Location</span><span>{project.location}</span></p>
            <p><span className="eyebrow">Year</span><span>{project.year}</span></p>
          </div>
        </section>

        <section className="project-overview container">
          <div className="project-list" data-reveal>
            <h2 className="project-label eyebrow">Services</h2>
            <ul>{project.services.map((service) => <li key={service}>{service}</li>)}</ul>
          </div>
          <div className="project-list project-location" data-reveal>
            <h2 className="project-label eyebrow">Place</h2>
            <ul><li>{project.location}</li><li>{project.year}</li></ul>
          </div>
          <div className="project-copy" data-reveal>
            <p className="text-large">{project.copy[0]}</p>
            <p className="text-large">{project.copy[1]}</p>
          </div>
        </section>

        <section className="project-shots project-shot-first container" aria-label={`${project.title} campaign, image one`}>
          <ProjectFrame image={project.shots[0]} />
        </section>

        <section className="project-stats container" aria-label="Project details">
          {project.stats.map((stat) => (
            <div className="project-stat" key={`${stat.value}-${stat.label}`} data-reveal>
              <p className="text-large">{stat.value}</p>
              <p className="project-label eyebrow">{stat.label}</p>
            </div>
          ))}
        </section>

        <section className="project-shots project-shot-pair container" aria-label={`${project.title} campaign, images two and three`}>
          <ProjectFrame image={project.shots[1]} className="project-frame-pair-first" />
          <ProjectFrame image={project.shots[2]} className="project-frame-pair-second" />
        </section>

        <section className="project-notes container">
          <h2 className="project-label eyebrow" data-reveal>On the making of it</h2>
          <div className="project-notes-copy" data-reveal>
            <p className="text-large">{project.notes[0]}</p>
            <p className="text-large">{project.notes[1]}</p>
          </div>
        </section>

        <section className="project-shots project-shot-last container" aria-label={`${project.title} campaign, closing image`}>
          <ProjectFrame image={project.endFrame || project.cover} />
        </section>

        <section className="project-next" aria-label="Next project">
          <div className="project-next-center container">
            <p className="project-label eyebrow" data-enter>Next in the index <span>·</span> {String(nextIndex + 1).padStart(2, "0")}</p>
            <Link href={`/work/${next.slug}`} className="project-next-link" data-cursor="NEXT PROJECT">
              <span className="project-next-title">{next.title}</span>
              <span className="project-next-arrow" aria-hidden="true">↗</span>
            </Link>
            <p className="project-next-meta eyebrow" data-enter>{next.discipline} <span>·</span> {next.year}</p>
          </div>
          <SiteFooter />
        </section>
      </main>
    </PageMotion>
  );
}
