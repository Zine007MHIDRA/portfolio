import { portfolioConfig } from "@/data/portfolio-config";
import { RollingPill } from "@/components/RollingPill";

export function AboutSection() {
  const { about } = portfolioConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="border-t border-[var(--line)] pt-12 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Narrative & direction */}
          <div className="lg:col-span-6">
            <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              ABOUT ME
            </p>

            <h2
              id="about-heading"
              className="mt-4 text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.03em] leading-[1.16] text-[var(--ink)]"
            >
              {about.headline}
            </h2>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[var(--ink-soft)]">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                CURRENTLY SEEKING
              </p>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[var(--ink)]">
                {about.seeking}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <RollingPill
                href={portfolioConfig.cvEnUrl}
                label="Resume (EN)"
                ariaLabel="Open English resume PDF in a new tab"
                variant="accent"
                external
              />
              <RollingPill
                href={portfolioConfig.cvFrUrl}
                label="CV (FR)"
                ariaLabel="Open French resume PDF in a new tab"
                variant="outline"
                external
              />
              <RollingPill
                href={portfolioConfig.linkedinUrl}
                label="LinkedIn"
                variant="subtle"
                external
              />
            </div>
          </div>

          {/* Right column: Academic & honors ledger */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            <div>
              <h3 className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                ACADEMIC BACKGROUND
              </h3>

              <div className="mt-4 border-t border-[var(--line)]">
                {about.education.map((item) => (
                  <div
                    key={item.institution}
                    className="border-b border-[var(--line)] py-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm sm:text-[15px] font-medium text-[var(--ink)]">
                        {item.institution}
                      </p>
                      <span className="font-mono-editorial text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-muted)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                CERTIFICATION & HONORS
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[var(--ink-soft)]">
                {about.honorsAndCerts.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5">
                    <span className="font-mono-editorial text-[var(--accent)]" aria-hidden="true">
                      +
                    </span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
