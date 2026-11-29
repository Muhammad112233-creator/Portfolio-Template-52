import Link from "next/link";
import { PageMotion, SiteFooter } from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <PageMotion className="not-found-motion">
      <main className="not-found-page">
        <section className="not-found container">
          <p className="eyebrow" data-enter>There’s a page missing <span>·</span> 404</p>
          <h1 className="not-found-title" data-enter>Not here<span className="title-period">.</span></h1>
          <p className="not-found-copy text-large" data-enter>
            This page has moved, or perhaps it never got made. Either way, the rest of the index is still open.
          </p>
          <div className="not-found-links" data-enter>
            <Link href="/" data-cursor="INDEX">Back to index <span aria-hidden="true">↗</span></Link>
            <Link href="/work" data-cursor="WORK">View selected work <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
        <SiteFooter variant="simple" />
      </main>
    </PageMotion>
  );
}
