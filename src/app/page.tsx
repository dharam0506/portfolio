import { getPortfolioContent } from "@/lib/content/store";
import { EditorialShell } from "@/components/layout/EditorialShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const revalidate = 60;

export default async function HomePage() {
  const { content } = await getPortfolioContent();

  return (
    <EditorialShell>
      <HeroSection
        profile={content.profile}
        projectsCount={content.projects.length}
        certificationsCount={content.certifications.length}
        experienceCount={content.experienceEntries.length}
      />
      <ProjectsSection projects={content.projects} />
      <ExperienceSection experienceEntries={content.experienceEntries} />
      <SkillsSection skillCategories={content.skillCategories} />
      <div>
        <ResearchSection researchPublication={content.researchPublication} />
        <CertificationsSection certifications={content.certifications} />
      </div>
      <EducationSection educationEntries={content.educationEntries} />
      <ContactSection profile={content.profile} />
    </EditorialShell>
  );
}
