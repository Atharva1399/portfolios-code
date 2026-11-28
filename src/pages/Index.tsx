import SiteLayout from '@/components/layout/SiteLayout';
import Intro from '@/components/home/Intro';
import GithubActivity from '@/components/GithubActivity';
import {
  Certifications,
  Experience,
  Projects,
  Recognition,
  ResearchAndDocs,
  Stack,
  Writing,
} from '@/components/home/Sections';
import Contact from '@/components/Contact';
import { pageMeta } from '@/data/seo';
import { useSeo } from '@/hooks/use-seo';

const Index = () => {
  useSeo(pageMeta['/'], '/');
  return (
    <SiteLayout>
      <div className="column pb-16">
        <Intro />
        <Writing />
        <Projects />
        <GithubActivity />
        <Experience />
        <ResearchAndDocs />
        <Stack />
        <Recognition />
        <Certifications />
        <Contact />
      </div>
    </SiteLayout>
  );
};

export default Index;
