import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { StickyNav } from "@/components/StickyNav";
import { ContactMarqueeFooter } from "@/components/ContactMarqueeFooter";
import { RollingPill } from "@/components/RollingPill";
import { caseStudies, getCaseStudyBySlug } from "@/data/project-case-studies";
import { portfolioConfig } from "@/data/portfolio-config";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: `Project Not Found / ${portfolioConfig.displayName}` };
  }
  return {
    title: `${study.title} / Case Study / ${portfolioConfig.displayName}`,
    description: study.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  const currentIndex = caseStudies.findIndex((item) => item.slug === study.slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <StickyNav login={portfolioConfig.githubUsername} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <article className="mx-auto max-w-[1440px] px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:px-10 lg:pb-24">
          {/* Breadcrumb & meta */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
            <Link
              href="/#selected-work"
              className="min-h-[44px] inline-flex items-center gap-2 font-mono-editorial text-[11px] uppercase tracking-[0.15em] text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Back to case studies</span>
            </Link>

            <p className="font-mono-editorial text-[11px] uppercase tracking-[0.15em] text-[var(--accent)]">
              {study.indexLabel} / {study.domain}
            </p>
          </div>

          {/* Case study hero */}
          <header className="mt-8 sm:mt-12">
            <h1 className="font-display text-[clamp(2.4rem,6.5vw,5.5rem)] font-bold uppercase leading-[0.94] text-[var(--ink)]">
              {study.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base sm:text-xl leading-relaxed text-[var(--ink-soft)]">
              {study.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono-editorial text-[11px] uppercase tracking-[0.12em] text-[var(--ink-soft)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <RollingPill
                href={study.liveUrl}
                label="Open live demo"
                variant="accent"
                external
              />
              <RollingPill
                href={study.repoUrl}
                label="Inspect source on GitHub"
                variant="outline"
                external
              />
            </div>
          </header>

          {/* Live application screenshot */}
          {study.screenshot && (
            <figure className="mt-10 sm:mt-14 border border-[var(--line)] bg-[var(--surface)] p-2 sm:p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={study.screenshot.src}
                alt={study.screenshot.alt}
                width={study.screenshot.width}
                height={study.screenshot.height}
                fetchPriority="high"
                className="w-full h-auto block"
              />
              <figcaption className="px-2 pt-3 pb-1 font-mono-editorial text-[11px] tracking-[0.06em] text-[var(--ink-muted)]">
                {study.screenshot.caption}
              </figcaption>
            </figure>
          )}

          {/* Results metrics row */}
          <section aria-label="Demonstrable results" className="mt-12 grid gap-4 sm:grid-cols-3">
            {study.results.map((result) => (
              <div
                key={result.label}
                className="border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
              >
                <p className="font-mono-editorial text-[11px] uppercase tracking-[0.15em] text-[var(--ink-muted)]">
                  {result.label}
                </p>
                <p className="mt-2 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--accent)]">
                  {result.value}
                </p>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-soft)]">
                  {result.detail}
                </p>
              </div>
            ))}
          </section>

          {/* Problem & Algorithms */}
          <div className="mt-14 grid gap-12 border-t border-[var(--line)] pt-12 lg:grid-cols-12 lg:gap-16">
            <section aria-labelledby="problem-heading" className="lg:col-span-5">
              <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                01 / THE PROBLEM
              </p>
              <h2
                id="problem-heading"
                className="mt-3 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]"
              >
                Why this system was built
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--ink-soft)]">
                {study.problem}
              </p>
            </section>

            <section aria-labelledby="tech-heading" className="lg:col-span-7">
              <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                02 / TECHNOLOGIES & ALGORITHMS
              </p>
              <h2
                id="tech-heading"
                className="mt-3 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]"
              >
                Core engineering mechanics
              </h2>

              <div className="mt-6 border-t border-[var(--line)]">
                {study.algorithmsAndTech.map((item) => (
                  <div key={item.name} className="border-b border-[var(--line)] py-4">
                    <h3 className="text-sm sm:text-base font-medium text-[var(--ink)]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[14px] leading-relaxed text-[var(--ink-soft)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Challenges & Architecture */}
          <div className="mt-14 grid gap-12 border-t border-[var(--line)] pt-12 lg:grid-cols-12 lg:gap-16">
            <section aria-labelledby="challenges-heading" className="lg:col-span-7">
              <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                03 / TECHNICAL CHALLENGES
              </p>
              <h2
                id="challenges-heading"
                className="mt-3 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]"
              >
                Bugs, trade-offs, and constraints solved
              </h2>

              <div className="mt-6 space-y-5">
                {study.challenges.map((challenge) => (
                  <div
                    key={challenge.title}
                    className="border border-[var(--line)] bg-[var(--surface)] p-5"
                  >
                    <h3 className="text-sm sm:text-base font-medium text-[var(--ink)]">
                      {challenge.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[14px] leading-relaxed text-[var(--ink-soft)]">
                      {challenge.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="architecture-heading" className="lg:col-span-5">
              <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                04 / ARCHITECTURE MAP
              </p>
              <h2
                id="architecture-heading"
                className="mt-3 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]"
              >
                Key modules in the repository
              </h2>

              <div className="mt-6 border-t border-[var(--line)]">
                {study.architecture.map((mod) => (
                  <div key={mod.file} className="border-b border-[var(--line)] py-3.5">
                    <p className="font-mono-editorial text-xs text-[var(--accent)]">
                      {mod.file}
                    </p>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-soft)]">
                      {mod.role}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Next case study link */}
          {nextStudy && (
            <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-8">
              <div>
                <p className="font-mono-editorial text-[11px] uppercase tracking-[0.15em] text-[var(--ink-muted)]">
                  NEXT CASE STUDY
                </p>
                <Link
                  href={`/projects/${nextStudy.slug}`}
                  className="mt-1 inline-flex min-h-[44px] items-center gap-3 text-xl sm:text-2xl font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>{nextStudy.title}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <RollingPill href="/#selected-work" label="All case studies" variant="outline" />
            </div>
          )}
        </article>
      </main>

      <ContactMarqueeFooter
        login={portfolioConfig.githubUsername}
        profileUrl={portfolioConfig.githubUrl}
      />
    </div>
  );
}
