"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { assetPath, Project } from "@/lib/site-data";

export default function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const dragRef = useRef({ pointerId: -1, startX: 0, delta: 0, moved: false });
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const arrangeCards = useCallback((index: number, drag = 0, immediate = false) => {
    if (typeof window === "undefined") return;
    const width = window.innerWidth;
    const cardWidth = Math.min(width * (width < 720 ? 0.8 : 0.56), 900);
    const gap = width < 720 ? 20 : 52;
    const step = cardWidth + gap;

    cardRefs.current.forEach((card, cardIndex) => {
      if (!card) return;
      const distance = cardIndex - index;
      const x = distance * step + drag;
      const close = Math.abs(distance) === 1;
      const scale = distance === 0 ? 1 : close ? 0.82 : 0.72;
      const opacity = distance === 0 ? 1 : close ? 0.47 : 0.12;
      const vars = {
        x,
        scale,
        opacity,
        rotationY: distance === 0 ? 0 : distance > 0 ? -5 : 5,
        zIndex: 20 - Math.abs(distance),
        duration: immediate ? 0 : 0.82,
        ease: "power3.out",
        overwrite: true,
      };
      if (immediate) gsap.set(card, vars);
      else gsap.to(card, vars);
    });
  }, []);

  useEffect(() => {
    activeRef.current = active;
    arrangeCards(active, 0, false);
  }, [active, arrangeCards]);

  useEffect(() => {
    arrangeCards(activeRef.current, 0, true);
    const onResize = () => arrangeCards(activeRef.current, 0, true);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [arrangeCards]);

  const step = useCallback((direction: number) => {
    setActive((current) => (current + direction + projects.length) % projects.length);
  }, [projects.length]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      delta: 0,
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    const delta = event.clientX - dragRef.current.startX;
    dragRef.current.delta = delta;
    if (Math.abs(delta) > 6) dragRef.current.moved = true;
    arrangeCards(activeRef.current, delta, true);
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId !== event.pointerId) return;
    const delta = dragRef.current.delta;
    const moved = dragRef.current.moved;
    dragRef.current.pointerId = -1;
    setDragging(false);
    if (Math.abs(delta) > 68) {
      step(delta < 0 ? 1 : -1);
    } else {
      arrangeCards(activeRef.current, 0, false);
    }
    if (moved) {
      window.setTimeout(() => {
        dragRef.current.moved = false;
      }, 40);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const current = projects[active];
  const number = String(active + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");

  return (
    <section className={`work-carousel${dragging ? " is-dragging" : ""}`} aria-label="Selected projects">
      <div
        className="carousel-stage"
        ref={stageRef}
        role="region"
        aria-label="Draggable project gallery. Use the arrow keys or controls to navigate."
        tabIndex={0}
        data-cursor="DRAG"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <div className="carousel-halo" aria-hidden="true" />
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            className={`carousel-card${index === active ? " is-active" : ""}`}
            aria-label={`Open ${project.title}, ${project.discipline}`}
            aria-hidden={index !== active}
            tabIndex={index === active ? 0 : -1}
            onClick={(event) => {
              if (dragRef.current.moved) {
                event.preventDefault();
                dragRef.current.moved = false;
              }
            }}
            onFocus={() => {
              if (index !== active) setActive(index);
            }}
          >
            <img
              src={assetPath(project.cover.src)}
              alt={project.cover.alt}
              draggable={false}
              style={{ objectPosition: project.cover.position || "center" }}
            />
            <span className="carousel-card-shade" aria-hidden="true" />
            <span className="carousel-card-index" aria-hidden="true">
              MV <i>·</i> {String(index + 1).padStart(2, "0")}
            </span>
            <span className="carousel-card-open" aria-hidden="true">View project <i>↗</i></span>
          </Link>
        ))}
        <p className="carousel-hint" aria-hidden="true">Drag to explore <span>—</span> Select a frame</p>
      </div>

      <div className="slide-info container">
        <div className="slide-info-left">
          <span className="eyebrow">Selected work</span>
          <span>2022 <i>—</i> 2026</span>
        </div>
        <div className="slide-info-current" aria-live="polite" aria-atomic="true">
          <span className="slide-title">{current.title}</span>
          <span className="slide-discipline">{current.discipline}</span>
        </div>
        <div className="slide-controls">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project" data-cursor="PREV">
            <span aria-hidden="true">←</span>
          </button>
          <span className="slide-count"><b>{number}</b><i> / </i>{total}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next project" data-cursor="NEXT">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
