import PortfolioPage from '@/components/PortfolioPage';
import { createSectionMetadata } from '@/lib/sectionMetadata';

export const metadata = createSectionMetadata(
  'Experience',
  'Explore the professional experience and career timeline of Md Rakib Hossen across Softvence IT Ltd., Hilnex IT Ltd., and Concord Group of Companies.',
  '/experience'
);

export default function ExperiencePage() {
  return <PortfolioPage />;
}
