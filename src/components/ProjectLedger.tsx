"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioProject } from "@/lib/github";
import { getCaseStudyByRepoName } from "@/data/project-case-studies";
import { RollingPill } from "@/components/RollingPill";

interface ProjectLedgerProps {
  id?: string;
  sectionLabel: string;
  projects: PortfolioProject[];
}

function formatEditorialTitle(name: string): string {
  return name.replace(/[-_]+/g, " ");
}

export function ProjectLedger({
  id,
  sectionLabel,
  projects,
}: ProjectLedgerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const isWideEnough = window.matchMedia("(min-width: 640px)").matches;
    if (!isWideEnough) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const titles = gsap.utils.toArray<HTMLElement>("[data-parallax-title]");
      titles.forEach((el, index) => {
        const isEven = index % 2 === 0;
        const startX = isEven ? 0 : () => window.innerWidth * 0.14;
        const endX = isEven ? () => window.innerWidth * 0.14 : 0;

        gsap.fromTo(
          el,
          { x: startX },
          {
            x: endX,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("article") ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, containerRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [projects]);

  return (
    <section
      id={id}
      ref={containerRef}
      aria-labelledby="selected-work-heading"
      className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div>
          <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            FEATURED CASE STUDIES
          </p>
          <h2
            id="selected-work-heading"
            className="mt-2 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]"
          >
            {sectionLabel}
          </h2>
        </div>
        <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[var(--ink-muted)]">
          Three end-to-end engineering builds documented by problem, algorithms, technical
          challenges, and measurable outcomes.
        </p>
      </div>

      <div className="border-t border-[var(--line)]">
        {projects.map((project, idx) => {
          const study = getCaseStudyByRepoName(project.name);
          const titleText = study ? study.title : formatEditorialTitle(project.displayTitle);
          const caseHref = study ? `/projects/${study.slug}` : project.repoUrl;
          const liveUrl = study?.liveUrl ?? project.liveUrl;
          const repoUrl = study?.repoUrl ?? project.repoUrl;
          const domainLabel = study
            ? `${study.indexLabel} / ${study.domain}`
            : `0${idx + 1} / ${project.category.toUpperCase()}`;
          const stackLabel = study
            ? study.stack.slice(0, 4).join(" · ")
            : project.language;
          const primaryOutcome = study?.results[0];

          return (
            <article
              key={project.name}
              className="group border-b border-[var(--line)] transition-colors duration-300 hover:bg-[var(--surface)]"
            >
              <div className="px-2 py-8 sm:px-4 sm:py-11 lg:px-5 lg:py-14">
                {/* Top metadata strip */}
                <div className="flex flex-wrap items-center justify-between gap-4 font-mono-editorial text-[11px] uppercase leading-[1.45] tracking-[0.15em] text-[var(--ink-muted)]">
                  <span className="text-[var(--accent)]">{domainLabel}</span>
                  <span>{stackLabel}</span>
                </div>

                {/* Gliding poster headline */}
                <div className="my-5 sm:my-7 overflow-x-clip px-1 sm:px-2">
                  <h3 className="font-display font-bold uppercase leading-[0.94] text-[clamp(2.35rem,7.8vw,6.2rem)]">
                    {study ? (
                      <Link
                        href={caseHref}
                        data-parallax-title
                        className="editorial-ink-sweep inline-block lg:whitespace-nowrap"
                      >
                        {titleText}
                      </Link>
                    ) : (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-parallax-title
                        className="editorial-ink-sweep inline-block lg:whitespace-nowrap"
                      >
                        {titleText}
                      </a>
                    )}
                  </h3>
                </div>

                {/* Case-study centerpiece: real live screenshot + problem/algorithms/results */}
                <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
                  {study?.screenshot && (
                    <div className="lg:col-span-7">
                      <Link
                        href={caseHref}
                        aria-label={`Read full case study for ${titleText}`}
                        className="block overflow-hidden border border-[var(--line)] bg-[var(--bg)]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={study.screenshot.src}
                          alt={study.screenshot.alt}
                          width={study.screenshot.width}
                          height={study.screenshot.height}
                          className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      </Link>
                    </div>
                  )}

                  <div className={`${study?.screenshot ? "lg:col-span-5" : "lg:col-span-12"} flex flex-col justify-between gap-6`}>
                    <div>
                      <p className="text-sm sm:text-base leading-relaxed text-[var(--ink)]">
                        {study?.tagline ?? project.summary}
                      </p>

                      {study && (
                        <ul className="mt-5 space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--ink-soft)]">
                          {study.highlights.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span className="font-mono-editorial text-[var(--accent)]" aria-hidden="true">
                                +
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {primaryOutcome && (
                        <div className="mt-5 border border-[var(--line)] bg-[var(--bg)] px-4 py-3">
                          <p className="font-mono-editorial text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted)]">
                            {primaryOutcome.label}
                          </p>
                          <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                            <span className="text-[var(--accent)]">{primaryOutcome.value}</span>
                            {" · "}
                            <span className="text-[var(--ink-soft)] font-normal">
                              {primaryOutcome.detail}
                            </span>
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {study && (
                        <RollingPill
                          href={caseHref}
                          label="Read case study"
                          variant="accent"
                        />
                      )}

                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo for ${titleText}`}
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-2 font-mono-editorial text-[11px] uppercase tracking-[0.15em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                        >
                          <span>LIVE DEMO</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}

                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View GitHub repository for ${titleText}`}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-2 font-mono-editorial text-[11px] uppercase tracking-[0.15em] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
                      >
                        <span>GITHUB</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
