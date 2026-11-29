import type { Metadata } from "next";
import { PageMotion, SiteFooter } from "@/components/SiteChrome";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Inquire",
  description: "Start a conversation with Mira Vale about an upcoming project.",
};

export default function InquirePage() {
  return (
    <PageMotion className="inquire-motion">
      <main className="inquire-page">
        <section className="inquire-hero container" aria-labelledby="inquire-title">
          <p className="eyebrow inquire-kicker" data-enter>For the next good thing <span>·</span> 01</p>
          <h1 id="inquire-title" className="inquire-title" data-enter>Inquire<span className="title-period">.</span></h1>
          <p className="inquire-copy text-large" data-enter>
            Tell me what you’re working on and where you could use a hand. A rough note is plenty; links, half-formed thoughts and odd references are very welcome.
          </p>
          <a className="inquire-email text-large" href={`mailto:${site.email}?subject=Project%20inquiry`} data-enter data-cursor="EMAIL">
            {site.email}<span aria-hidden="true">↗</span>
          </a>
          <p className="inquire-note eyebrow" data-enter>{site.availability}</p>
          <ul className="inquire-links" data-enter aria-label="Social profiles">
            {site.social.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer" data-cursor="OPEN">
                  {item.label}<span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <SiteFooter variant="simple" />
      </main>
    </PageMotion>
  );
}
