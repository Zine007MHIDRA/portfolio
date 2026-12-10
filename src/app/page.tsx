import { StickyNav } from "@/components/StickyNav";
import { EditorialHero } from "@/components/EditorialHero";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { AboutSection } from "@/components/AboutSection";
import { TechnicalCredibility } from "@/components/TechnicalCredibility";
import { ContactMarqueeFooter } from "@/components/ContactMarqueeFooter";
import { getPortfolioData } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <StickyNav login={data.profile.login} />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <EditorialHero
          login={data.profile.login}
          bio={data.profile.bio}
          hasHeroVideo={data.hasHeroVideo}
          hasHeroPoster={data.hasHeroPoster}
        />

        <ProjectsShowcase featuredProjects={data.featuredProjects} />

        <AboutSection />

        <TechnicalCredibility />
      </main>

      <ContactMarqueeFooter login={data.profile.login} profileUrl={data.profile.profileUrl} />
    </div>
  );
}
