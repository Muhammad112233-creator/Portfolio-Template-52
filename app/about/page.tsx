import type { Metadata } from "next";
import { PageMotion, Seal, SiteFooter } from "@/components/SiteChrome";
import { assetPath, projects, site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description: "A little about Mira Vale’s independent art direction practice and the way it works.",
};

const approach = [
  "Start with the actual problem.",
  "Make the useful thing beautiful.",
  "Keep the good accidents.",
  "Finish the last ten percent.",
  "Leave the work in good hands.",
];

const fields = [
  "Fashion & objects",
  "Food & hospitality",
  "Culture & publishing",
  "Independent makers",
  "Places with a point of view",
  "People building something slowly",
];

export default function AboutPage() {
  return (
    <PageMotion className="about-motion">
      <main className="about-page">
        <section className="about-hero" aria-labelledby="about-title">
          <div className="container about-hero-inner">
            <svg className="about-orbit" viewBox="0 0 520 520" aria-hidden="true">
              <defs>
                <path id="about-orbit-path" d="M260 260 m-218 0 a218 218 0 1 1 436 0 a218 218 0 1 1 -436 0" />
              </defs>
              <circle cx="260" cy="260" r="217" fill="none" stroke="currentColor" strokeOpacity=".22" />
              <text>
                <textPath href="#about-orbit-path" startOffset="0%">
                  A CLEAR IDEA · GOOD PEOPLE · ROOM TO MAKE · MIRA VALE · A CLEAR IDEA · GOOD PEOPLE · ROOM TO MAKE ·
                </textPath>
              </text>
            </svg>
            <p className="eyebrow about-kicker" data-enter>Notes from the practice <span>·</span> 01</p>
            <h1 id="about-title" className="about-headline" data-enter>
              I like good ideas <br />
              <em>with room to breathe.</em>
            </h1>
            <p className="about-intro text-large" data-enter>
              {site.name} is an independent art direction practice for people who care about the details—and the feeling that stays after them.
            </p>
          </div>
        </section>

        <section className="about-logo" aria-label="Mira Vale monogram">
          <div className="container" data-reveal>
            <Seal />
          </div>
        </section>

        <section className="about-portrait">
          <figure className="portrait fluid-image" data-reveal>
            <img
              src={assetPath("/images/about/portrait.jpg")}
              alt="A thoughtful portrait by a window, softened by reflections in the glass"
              data-parallax
              loading="lazy"
            />
            <span className="portrait-wash" aria-hidden="true" />
            <figcaption className="portrait-caption">
              <p className="eyebrow">Independent since 2018</p>
              <p className="portrait-caption-main">Good work is a conversation, not a reveal.</p>
              <p className="eyebrow">Image <span>/</span> Identity <span>/</span> Campaign</p>
            </figcaption>
          </figure>
        </section>

        <section className="about-info container">
          <div className="info-list" data-reveal>
            <h2 className="info-label eyebrow">What I do</h2>
            <ul>
              <li>Art direction</li>
              <li>Visual identity</li>
              <li>Campaign design</li>
              <li>Photography direction</li>
              <li>Editorial</li>
              <li>Packaging</li>
              <li>Motion & digital</li>
              <li>Creative partnership</li>
            </ul>
          </div>
          <div className="info-list" data-reveal>
            <h2 className="info-label eyebrow">Good company</h2>
            <ul>
              {fields.map((field) => <li key={field}>{field}</li>)}
            </ul>
          </div>
          <div className="about-copy" data-reveal>
            <p className="text-large">
              I work with small teams and independent brands to find the thread that makes a project feel like itself. Sometimes that is a wordmark. Sometimes it is the way a light falls across a table at 7:12 in the evening.
            </p>
            <p className="text-large">
              The process is straightforward: listen well, make a few considered choices, and stay close while those choices become real. I like working with people who know their subject inside out and are still curious about it.
            </p>
            <p className="text-large">
              Based wherever the work is, usually with a notebook in my bag and one more frame left on the roll.
            </p>
          </div>
        </section>

        <section className="about-credits">
          <div className="container credits-grid">
            <h2 className="credits-label eyebrow" data-reveal>Things I come back to</h2>
            <ul className="credits-list" data-reveal>
              {approach.map((note) => <li key={note}>{note}</li>)}
            </ul>
            <h2 className="credits-label eyebrow credits-label-second" data-reveal>Selected work</h2>
            <ul className="credits-list credits-list-second" data-reveal>
              {projects.map((project) => <li key={project.slug}>{project.title}</li>)}
              <li>And a few things still in the notebook</li>
            </ul>
            <Seal className="credits-seal" />
          </div>
        </section>

        <SiteFooter />
      </main>
    </PageMotion>
  );
}
