import PortfolioPage from '@/components/PortfolioPage';
import { createSectionMetadata } from '@/lib/sectionMetadata';

export const metadata = createSectionMetadata(
  'About',
  'Learn about Md Rakib Hossen, a Full-Stack Developer specializing in Next.js, React.js, TypeScript, MERN Stack, Bubble.io, and Webflow.',
  '/about'
);

export default function AboutPage() {
  return <PortfolioPage />;
}
