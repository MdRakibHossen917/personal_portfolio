import { NavItem, SectionId } from '@/types';

export const navItems: NavItem[] = [
  { id: 'hero', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'experience', label: 'Experience', href: '/experience' },
  { id: 'skills', label: 'Skills', href: '/skills' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const sectionOrder: SectionId[] = navItems.map((item) => item.id);

const pathToSectionMap = new Map<string, SectionId>(navItems.map((item) => [item.href, item.id]));
const sectionToPathMap = new Map<SectionId, string>(navItems.map((item) => [item.id, item.href]));

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed.toLowerCase() || '/';
}

export function getSectionIdFromPath(pathname: string): SectionId | null {
  return pathToSectionMap.get(normalizePathname(pathname)) ?? null;
}

export function getPathFromSectionId(sectionId: SectionId): string {
  return sectionToPathMap.get(sectionId) ?? '/';
}

export function getSectionIdFromHash(hash: string): SectionId | null {
  if (!hash) {
    return null;
  }
  const cleaned = hash.replace(/^\/?#/, '').toLowerCase();
  return sectionOrder.includes(cleaned as SectionId) ? (cleaned as SectionId) : null;
}

export function isPortfolioSectionPath(pathname: string): boolean {
  return getSectionIdFromPath(pathname) !== null;
}
