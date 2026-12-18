import PortfolioPage from '@/components/PortfolioPage';
import { createSectionMetadata } from '@/lib/sectionMetadata';

export const metadata = createSectionMetadata(
  'Services',
  'Full-stack web development, frontend engineering, Bubble.io MVP, and Webflow services offered by Md Rakib Hossen.',
  '/services'
);

export default function ServicesPage() {
  return <PortfolioPage />;
}
