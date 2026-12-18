import PortfolioPage from '@/components/PortfolioPage';
import { createSectionMetadata } from '@/lib/sectionMetadata';

export const metadata = createSectionMetadata(
  'Projects',
  'Selected full-stack, frontend, Bubble.io, and Webflow projects built by Md Rakib Hossen.',
  '/projects'
);

export default function ProjectsPage() {
  return <PortfolioPage />;
}
