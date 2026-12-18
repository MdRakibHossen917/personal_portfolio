import PortfolioPage from '@/components/PortfolioPage';
import { createSectionMetadata } from '@/lib/sectionMetadata';

export const metadata = createSectionMetadata(
  'Contact',
  'Get in touch with Md Rakib Hossen for full-stack web development, Next.js, React, Bubble.io, or Webflow projects.',
  '/contact'
);

export default function ContactPage() {
  return <PortfolioPage />;
}
