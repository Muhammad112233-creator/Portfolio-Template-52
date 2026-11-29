"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/lib/site-data";

const navItems = [
  { label: "Index", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Inquire", href: "/inquire" },
];

export function SiteNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current.querySelectorAll(".nav-reveal"),
      { yPercent: 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        delay: 0.25,
        clearProps: "transform",
      },
    );
  }, []);

  const closeMenu = useCallback(() => {
    if (!open || !panelRef.current) return;
    busy.current = true;
    const links = panelRef.current.querySelectorAll(".menu-link-inner");
    gsap.killTweensOf(panelRef.current);
    gsap.killTweensOf(links);
    gsap
      .timeline({
        onComplete: () => {
          setOpen(false);
          busy.current = false;
        },
      })
      .to(links, {
        yPercent: -110,
        duration: 0.28,
        stagger: 0.025,
        ease: "power2.in",
      })
      .to(
        panelRef.current,
        {
          clipPath: "inset(0 100% 100% 0 round 0.45rem)",
          duration: 0.52,
          ease: "power4.inOut",
        },
        "-=0.05",
      )
      .set(panelRef.current, { visibility: "hidden" });
  }, [open]);

  const openMenu = useCallback(() => {
    if (open || busy.current || !panelRef.current) return;
    busy.current = true;
    setOpen(true);
    const links = panelRef.current.querySelectorAll(".menu-link-inner");
    gsap.set(panelRef.current, {
      visibility: "visible",
      clipPath: "inset(0 100% 100% 0 round 0.45rem)",
    });
    gsap.set(links, { yPercent: 110 });
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
        },
      })
      .to(panelRef.current, {
        clipPath: "inset(0 0% 0% 0 round 0.45rem)",
        duration: 0.72,
        ease: "power4.inOut",
      })
      .to(
        links,
        {
          yPercent: 0,
          duration: 0.52,
          stagger: 0.075,
          ease: "power3.out",
        },
        "-=0.26",
      );
  }, [open]);

  const toggleMenu = () => (open ? closeMenu() : openMenu());

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        navRef.current &&
        !navRef.current.contains(target) &&
        !panelRef.current?.contains(target)
      ) {
        closeMenu();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, closeMenu]);

  useEffect(() => {
    if (open) closeMenu();
    // Closing on route change is intentional; the menu should never persist over a new page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <nav
      className={`site-nav${open ? " is-menu-open" : ""}`}
      aria-label="Main navigation"
      ref={navRef}
    >
      <div className="container nav-container">
        <button
          className="menu-toggle nav-reveal"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu-panel"
          onClick={toggleMenu}
          data-cursor={open ? "CLOSE" : "MENU"}
        >
          <span className="nav-mask menu-toggle-mask">
            <span className="menu-toggle-words">
              <span className="menu-toggle-word">Menu</span>
              <span className="menu-toggle-word menu-close-word" aria-hidden="true">
                Close
              </span>
            </span>
          </span>
          <span className="menu-plus" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <Link href="/" className="nav-brand nav-reveal" aria-label={`${site.name} — home`}>
          <span className="nav-mask">
            <span className="nav-line">{site.name}</span>
          </span>
        </Link>

        <Link href="/inquire" className="nav-inquire nav-reveal" data-cursor="SAY HELLO">
          <span className="nav-mask">
            <span className="nav-line">Inquire</span>
          </span>
          <span className="nav-arrow" aria-hidden="true">↗</span>
        </Link>
      </div>

      <div
        className="menu-panel"
        id="site-menu-panel"
        ref={panelRef}
        aria-hidden={!open}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) closeMenu();
        }}
      >
        <div className="menu-panel-top">
          <span className="eyebrow">A small index</span>
          <span className="menu-panel-mark" aria-hidden="true">MV</span>
        </div>
        <ul className="menu-links">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                tabIndex={open ? 0 : -1}
                aria-current={pathname === item.href ? "page" : undefined}
                className="menu-link"
                data-cursor="GO"
              >
                <span className="menu-link-inner">{item.label}</span>
                <span className="menu-link-number">0{index + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="menu-panel-foot">{site.location} <span>·</span> {site.role}</p>
      </div>
    </nav>
  );
}

export function ScrollDriver() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.12,
      smoothWheel: true,
      wheelMultiplier: 0.86,
      touchMultiplier: 1.05,
      syncTouch: false,
    });
    const onScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", onScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return null;
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const label = labelRef.current;
    if (!cursor || !label) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    document.body.classList.add("has-custom-cursor");
    const setX = gsap.quickTo(cursor, "x", { duration: 0.22, ease: "power3.out" });
    const setY = gsap.quickTo(cursor, "y", { duration: 0.22, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      setX(event.clientX);
      setY(event.clientY);
      cursor.classList.add("is-visible");
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>("[data-cursor], a, button");
      const nextLabel = interactive?.dataset.cursor || (interactive ? "OPEN" : "");
      label.textContent = nextLabel;
      cursor.classList.toggle("is-active", Boolean(interactive));
    };
    const onDown = () => cursor.classList.add("is-pressed");
    const onUp = () => cursor.classList.remove("is-pressed");
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <span className="cursor-orbit" />
      <span className="cursor-dot" />
      <span className="cursor-label" ref={labelRef} />
    </div>
  );
}

export function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const loader = loaderRef.current;
    const counter = counterRef.current;
    if (!loader || !counter) return;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("mira-vale-intro") === "seen";
    } catch {
      // Storage can be disabled in private or sandboxed browsing contexts.
    }
    if (seen) {
      setVisible(false);
      return;
    }

    const count = { value: 0 };
    const timeline = gsap.timeline({
      delay: 0.16,
      onComplete: () => {
        try {
          window.sessionStorage.setItem("mira-vale-intro", "seen");
        } catch {
          // The loading transition still completes when storage is unavailable.
        }
        setVisible(false);
      },
    });
    timeline.to(count, {
      value: 100,
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.01 : 0.92,
      ease: "power2.inOut",
      onUpdate: () => {
        counter.textContent = String(Math.round(count.value)).padStart(3, "0");
      },
    });
    timeline.to(
      loader,
      {
        yPercent: -100,
        duration: 0.82,
        ease: "power4.inOut",
      },
      "+=0.12",
    );
    return () => {
      timeline.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="page-loader" ref={loaderRef} aria-hidden="true">
      <div className="loader-top"><span>MV — 01</span><span>Selected practice</span></div>
      <div className="loader-center">
        <span className="loader-mark">MV</span>
        <span className="loader-counter" ref={counterRef}>000</span>
      </div>
      <div className="loader-bottom"><span>Art direction / Visual identity</span><span>Loading</span></div>
    </div>
  );
}

export function SiteFooter({ variant = "full" }: { variant?: "full" | "simple" }) {
  if (variant === "simple") {
    return (
      <footer className="footer-simple">
        <div className="container footer-simple-grid">
          <p className="footer-simple-left">{site.descriptor}</p>
          <p className="footer-simple-middle">Folio No. 01 <span>—</span> 2026</p>
          <p className="footer-simple-right">{site.availability}</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-group footer-credit">
          <p className="footer-label">On the record</p>
          <p>{site.name} © 2026</p>
          <p>Independent practice</p>
        </div>
        <div className="footer-group footer-contact">
          <p className="footer-label">Say hello</p>
          <a href={`mailto:${site.email}`} data-cursor="EMAIL">{site.email} <span>↗</span></a>
          <p>{site.availability}</p>
        </div>
        <div className="footer-group footer-social">
          <p className="footer-label">Elsewhere</p>
          {site.social.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer" data-cursor="OPEN">
              {item.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <div className="footer-baseline">
          <Link href="/" className="footer-seal-link" aria-label={`${site.name} — back to index`} data-cursor="INDEX">
            <span className="footer-seal" aria-hidden="true">MV</span>
            <span>{site.name}</span>
          </Link>
          <p>Built slowly, with care <span>·</span> 2026</p>
          <Link href="/work" data-cursor="WORK">Selected work <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </footer>
  );
}

export function PageMotion({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      const entering = root.querySelectorAll<HTMLElement>("[data-enter]");
      if (!prefersReduced) {
        if (entering.length) {
          gsap.fromTo(
            entering,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.02,
              stagger: 0.075,
              ease: "power3.out",
              delay: 0.12,
              clearProps: "transform,opacity",
            },
          );
        }

        root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                once: true,
              },
              clearProps: "transform,opacity",
            },
          );
        });

        root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.to(element, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: element.closest(".fluid-image") || element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        });
      } else if (entering.length) {
        gsap.set(entering, { clearProps: "all" });
      }
    }, root);

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => context.revert();
  }, [pathname]);

  return (
    <div className={`motion-page ${className}`} ref={rootRef} key={pathname}>
      {children}
    </div>
  );
}

export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`brand-seal ${className}`}
      viewBox="0 0 200 200"
      role="img"
      aria-label={`${site.name} monogram`}
    >
      <defs>
        <path id="seal-ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
      </defs>
      <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeOpacity=".28" />
      <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeOpacity=".28" />
      <text className="seal-copy">
        <textPath href="#seal-ring" startOffset="0%">MIRA VALE · INDEPENDENT ART DIRECTION · </textPath>
      </text>
      <text x="100" y="113" className="seal-initials" textAnchor="middle">MV</text>
      <circle cx="100" cy="100" r="3" fill="currentColor" />
    </svg>
  );
}
