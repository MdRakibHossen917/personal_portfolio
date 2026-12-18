import PortfolioPage from '@/components/PortfolioPage';
import { createSectionMetadata } from '@/lib/sectionMetadata';

export const metadata = createSectionMetadata(
  'Skills',
  'Technical skills and expertise of Md Rakib Hossen across Next.js, React.js, TypeScript, Node.js, MongoDB, MySQL, Bubble.io, and Webflow.',
  '/skills'
);

export default function SkillsPage() {
  return <PortfolioPage />;
}
