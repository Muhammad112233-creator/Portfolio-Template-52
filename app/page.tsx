import ThreeMark from "@/components/ThreeMark";
import { PageMotion, SiteFooter } from "@/components/SiteChrome";
import { site } from "@/lib/site-data";

export default function HomePage() {
  return (
    <PageMotion className="home-motion">
      <main className="home-page">
        <section className="home-hero" aria-labelledby="home-title">
          <h1 id="home-title" className="sr-only">
            {site.name}, {site.role}
          </h1>
          <div className="home-atmosphere" aria-hidden="true" />
          <div className="hero-wordmark" aria-hidden="true">MV</div>
          <ThreeMark />

          <div className="hero-topline container" data-enter>
            <p className="eyebrow">Art direction <span>·</span> Visual identity <span>·</span> Image</p>
            <p className="eyebrow">Independent practice <span>—</span> 2026</p>
          </div>

          <div className="hero-caption" data-enter>
            <span className="hero-caption-rule" />
            <p>{site.name}</p>
            <span className="hero-caption-sub">A clear idea, made tangible.</span>
          </div>

          <div className="hero-side-note" aria-hidden="true">
            <span>01</span>
            <span>°</span>
            <span>04</span>
          </div>

          <SiteFooter variant="simple" />
        </section>
      </main>
    </PageMotion>
  );
}
