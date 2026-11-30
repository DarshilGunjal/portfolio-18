import { Hero } from '@/components/Hero';
import { WorkGrid } from '@/components/WorkGrid';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceList } from '@/components/ExperienceList';
import { ArticlesGrid } from '@/components/ArticlesGrid';
import { LogoWall } from '@/components/LogoWall';
import { TestimonialsSlider } from '@/components/TestimonialsSlider';

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkGrid />
      <AboutSection />
      <ExperienceList />
      <ArticlesGrid />
      <LogoWall />
      <TestimonialsSlider />
    </>
  );
}
