'use client';

import Link, { type LinkProps } from 'next/link';
import { useSectionNavigation } from './SectionNavigationProvider';

type SectionLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> &
  LinkProps & {
    href: string;
    onNavigate?: () => void;
    children: React.ReactNode;
  };

export default function SectionLink({
  href,
  onClick,
  onNavigate,
  children,
  ...props
}: SectionLinkProps) {
  const { navigateToSection } = useSectionNavigation();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    onClick?.(e);
    if (!e.defaultPrevented) {
      navigateToSection(href, e);
    }
  };

  return (
    <Link href={href} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
