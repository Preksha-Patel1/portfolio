import { useEffect } from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { LeadershipSection } from '@/components/sections/LeadershipSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { SITE_CONFIG } from '@/content/site';

export function HomePage() {
  useEffect(() => {
    document.title = `${SITE_CONFIG.shortName} | Software Developer`;
  }, []);

  return (
    <div>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <LeadershipSection />
      <EducationSection />
      <ContactSection />
    </div>
  );
}
