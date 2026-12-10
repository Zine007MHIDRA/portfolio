import Link from "next/link";
import { caseStudies } from "@/data/project-case-studies";

const CORE_STACK_GROUPS = [
  {
    category: "Simulation & Numerical Python",
    tools: "Python, NumPy, FastF1, Recharts, Streamlit, MATLAB, SPSS",
  },
  {
    category: "Full-Stack Web, Desktop & Mobile",
    tools: "TypeScript, Next.js, React, Electron, Capacitor, Zustand, Tailwind CSS, Supabase, Vercel",
  },
  {
    category: "Systems, Security & Core CS",
    tools: "FastAPI, PostgreSQL / SQLite, Linux, C, Git / GitHub, OOP, UML, Data Structures",
  },
];

export function TechnicalCredibility() {
  return (
    <section
      id="credibility"
      aria-labelledby="credibility-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="border-t border-[var(--line)] pt-12 sm:pt-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Engineering problems solved & measurable results */}
          <div className="lg:col-span-7">
            <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              ENGINEERING PRACTICE
            </p>
            <h2
              id="credibility-heading"
              className="mt-4 text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-[var(--ink)]"
            >
              Problems solved and verifiable outcomes across three domains.
            </h2>

            <div className="mt-8 border-t border-[var(--line)]">
              {caseStudies.map((study) => (
                <div
                  key={study.slug}
                  className="border-b border-[var(--line)] py-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <Link
                      href={`/projects/${study.slug}`}
                      className="min-h-[44px] inline-flex items-center text-base sm:text-lg font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                    >
                      {study.title}
                    </Link>
                    <span className="font-mono-editorial text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                      {study.results[0]?.value}
                    </span>
                  </div>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-soft)]">
                    <strong className="font-medium text-[var(--ink)]">
                      {study.challenges[0]?.title}:
                    </strong>{" "}
                    {study.challenges[0]?.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Core stack & languages actually shipped */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <h3 className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                LANGUAGES & FRAMEWORKS USED IN PRODUCTION
              </h3>

              <div className="mt-6 space-y-6">
                {CORE_STACK_GROUPS.map((group) => (
                  <div key={group.category} className="border-b border-[var(--line)] pb-5">
                    <p className="font-mono-editorial text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      {group.category}
                    </p>
                    <p className="mt-2 text-base sm:text-lg font-medium leading-snug text-[var(--ink)]">
                      {group.tools}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                DOCUMENTED ARCHITECTURE
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                Each featured project includes full module breakdowns, calibration notes, and source
                repositories you can inspect directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
