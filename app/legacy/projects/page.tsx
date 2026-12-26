"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/legacy/LegacyNavbar";
import ProjectCover from "@/components/ProjectCover";
import { useTheme } from "@/components/ThemeProvider";
import type { ProjectItem } from "@/lib/projects";
import { useProjectOrder, orderLabels } from "@/lib/useProjectOrder";

function ProjectCard({
  project,
  isDimmed,
  onHoverStart,
  onHoverEnd,
}: {
  project: ProjectItem;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  return (
    <Link
      href={`/legacy/projects/${project.slug}`}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      onClick={() => {
        try {
          sessionStorage.setItem("projects-last-viewed", project.slug);
        } catch {
          // ignore storage errors
        }
      }}
      draggable={false}
      className={`project-card group block shrink-0 snap-start transition-opacity duration-300 ${
        isDimmed ? "opacity-75" : "opacity-100"
      }`}
    >
      {/* Preview Image Container */}
      <div
        data-slug={project.slug}
        className="relative aspect-[3/2] w-full overflow-hidden bg-[color-mix(in_srgb,var(--foreground-color)_6%,transparent)]"
      >
        <div className="h-full w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.015]">
          <ProjectCover project={project} />
        </div>

        {/* Hover Pill: "view project" at bottom-left */}
        <span className="pointer-events-none absolute bottom-4 left-4 z-30 translate-y-1 rounded-full bg-[rgb(0_0_0/0.58)] px-3 py-1.5 font-geistMono text-[12px] text-dark-foreground opacity-0 backdrop-blur-md transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          view project
        </span>
      </div>

      {/* Row 1: Project Name + Dim Monospace Season Label */}
      <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="whitespace-nowrap font-geistSans text-[15px] font-normal text-foreground group-hover:text-[#48bcce] transition-colors duration-200">
          {project.name}
        </span>
        <span className="whitespace-nowrap font-geistMono text-[12px] text-[var(--muted-color)]">
          {project.season}
        </span>
      </div>

      {/* Row 2: One-Line Description in Dim, Lighter Text */}
      <p className="mt-1 max-w-[70ch] font-geistSans text-[14px] leading-[1.5] text-[var(--muted-color)]">
        {project.tagline}
      </p>
    </Link>
  );
}

export default function ProjectsPage() {
  const { theme } = useTheme();
  const { projects, order, changeOrder } = useProjectOrder();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const targetScrollRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const isAnimatingRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragScrollLeftRef = useRef<number>(0);
  const didDragRef = useRef(false);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    // Restore last viewed card position if returning from detail page
    try {
      const lastSlug = sessionStorage.getItem("projects-last-viewed");
      if (lastSlug) {
        const cardEl = el.querySelector<HTMLElement>(`[data-slug="${lastSlug}"]`);
        if (cardEl) {
          const padLeft = parseFloat(getComputedStyle(el).paddingLeft) || 0;
          el.scrollLeft = Math.max(0, cardEl.offsetLeft - padLeft);
          targetScrollRef.current = el.scrollLeft;
        }
      }
    } catch {
      // ignore
    }
  }, [order]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const animateScroll = () => {
      if (!el) return;
      const diff = targetScrollRef.current - el.scrollLeft;
      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = targetScrollRef.current;
        isAnimatingRef.current = false;
        return;
      }
      el.scrollLeft += diff * 0.18;
      rafRef.current = requestAnimationFrame(animateScroll);
    };

    const startSmoothScroll = (nextTarget: number) => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      targetScrollRef.current = Math.max(0, Math.min(maxScroll, nextTarget));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.scrollLeft = targetScrollRef.current;
        return;
      }
      if (!isAnimatingRef.current) {
        isAnimatingRef.current = true;
        rafRef.current = requestAnimationFrame(animateScroll);
      }
    };

    // Translate vertical mouse wheel into smooth sideways movement
    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 640) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        targetScrollRef.current = el.scrollLeft;
        return;
      }
      e.preventDefault();
      const mult = e.deltaMode === 1 ? 16 : 1;
      const delta = (e.deltaY || e.deltaX) * mult;
      const base = isAnimatingRef.current ? targetScrollRef.current : el.scrollLeft;
      startSmoothScroll(base + delta);
    };

    // Keyboard Left / Right arrow navigation
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const base = isAnimatingRef.current ? targetScrollRef.current : el.scrollLeft;
        startSmoothScroll(base + 420);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const base = isAnimatingRef.current ? targetScrollRef.current : el.scrollLeft;
        startSmoothScroll(base - 420);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Click-and-drag support on desktop
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el || e.button !== 0) return;
    cancelAnimationFrame(rafRef.current);
    isAnimatingRef.current = false;
    didDragRef.current = false;
    isDraggingRef.current = true;
    dragStartXRef.current = e.pageX - el.offsetLeft;
    dragScrollLeftRef.current = el.scrollLeft;
    targetScrollRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.25;
    if (Math.abs(walk) > 6) didDragRef.current = true;
    scrollRef.current.scrollLeft = dragScrollLeftRef.current - walk;
    targetScrollRef.current = scrollRef.current.scrollLeft;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      className={`h-[100dvh] w-full overflow-hidden bg-background text-foreground transition-colors duration-300 ${theme}`}
    >
      <Navbar />

      <main className="flex h-full flex-col justify-center pt-20 sm:pt-16 md:pt-12">
        <label className="relative ml-[max(1.5rem,6.5vw)] flex w-fit shrink-0 items-center gap-2 font-geistMono text-[13px] md:absolute md:top-5 md:z-50">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M2 4h12M2 8h8M2 12h4" />
          </svg>
          <select
            aria-label="Sort projects"
            value={order}
            onChange={(event) => {
              changeOrder(event.target.value);
              cancelAnimationFrame(rafRef.current);
              isAnimatingRef.current = false;
              targetScrollRef.current = 0;
              if (scrollRef.current) scrollRef.current.scrollLeft = 0;
            }}
            className="h-11 cursor-pointer appearance-none bg-transparent pr-5 focus-visible:outline-offset-2"
          >
            {Object.entries(orderLabels).map(([value, label]) => (
              <option className="bg-background text-foreground" key={value} value={value}>{label}</option>
            ))}
          </select>
          <svg aria-hidden="true" className="pointer-events-none absolute right-0" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="m2 4 4 4 4-4" />
          </svg>
        </label>
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onClickCapture={(event) => {
            if (didDragRef.current) {
              event.preventDefault();
              event.stopPropagation();
              didDragRef.current = false;
            }
          }}
          aria-label="Projects carousel"
          className="projects-track flex gap-3 overflow-x-auto snap-x snap-mandatory sm:snap-none py-4 no-scrollbar cursor-grab active:cursor-grabbing"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              isDimmed={hoveredSlug !== null && hoveredSlug !== project.slug}
              onHoverStart={() => setHoveredSlug(project.slug)}
              onHoverEnd={() => setHoveredSlug(null)}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
