'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
import {
  getPathFromSectionId,
  getSectionIdFromHash,
  getSectionIdFromPath,
  isPortfolioSectionPath,
  normalizePathname,
  sectionOrder,
} from '@/data/navigation';
import { SectionId } from '@/types';

const HEADER_OFFSET = 76;
const MANUAL_SCROLL_LOCK_MS = 900;

interface SectionNavigationContextValue {
  activeSection: SectionId | null;
  navigateToSection: (href: string, e?: React.MouseEvent<HTMLElement>) => void;
}

const SectionNavigationContext = createContext<SectionNavigationContextValue | null>(null);

function resolveInitialSection(pathname: string): SectionId | null {
  const normalized = normalizePathname(pathname);
  const sectionFromPath = getSectionIdFromPath(normalized);
  if (sectionFromPath) {
    return sectionFromPath;
  }
  if (normalized.startsWith('/projects/')) {
    return 'projects';
  }
  return null;
}

function resolveTargetSection(href: string): SectionId | null {
  if (href.includes('#')) {
    const hashPart = href.slice(href.indexOf('#'));
    const fromHash = getSectionIdFromHash(hashPart);
    if (fromHash) {
      return fromHash;
    }
  }
  return getSectionIdFromPath(href);
}

function scrollToSection(sectionId: SectionId, behavior: ScrollBehavior = 'smooth'): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  if (sectionId === 'hero') {
    window.scrollTo({ top: 0, behavior });
    return true;
  }
  const element = document.getElementById(sectionId);
  if (!element) {
    return false;
  }
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.scrollY - HEADER_OFFSET;
  window.scrollTo({
    top: Math.max(0, offsetPosition),
    behavior,
  });
  return true;
}

export function SectionNavigationProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const [activeSection, setActiveSectionState] = useState<SectionId | null>(() =>
    resolveInitialSection(pathname)
  );

  const activeSectionRef = useRef<SectionId | null>(activeSection);
  const isManualScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasInitializedRef = useRef(false);
  const lastSyncedPathRef = useRef<string>(normalizePathname(pathname));

  const setActiveSection = useCallback((section: SectionId | null) => {
    activeSectionRef.current = section;
    setActiveSectionState(section);
  }, []);

  const lockManualScroll = useCallback((durationMs = MANUAL_SCROLL_LOCK_MS) => {
    isManualScrollRef.current = true;
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, durationMs);
  }, []);

  const navigateToSection = useCallback(
    (href: string, e?: React.MouseEvent<HTMLElement>) => {
      const targetId = resolveTargetSection(href);
      if (!targetId || typeof window === 'undefined') {
        return;
      }

      if (!isPortfolioSectionPath(window.location.pathname)) {
        // Allow Next.js Link navigation from subpages (e.g. /projects/[slug]) to the clean section URL
        return;
      }

      e?.preventDefault();

      const targetPath = getPathFromSectionId(targetId);
      lockManualScroll();
      setActiveSection(targetId);
      scrollToSection(targetId, 'smooth');

      if (normalizePathname(window.location.pathname) !== targetPath || window.location.hash) {
        lastSyncedPathRef.current = targetPath;
        window.history.pushState(null, '', targetPath);
      }
    },
    [lockManualScroll, setActiveSection]
  );

  // Handle initial route/hash scroll and cross-page navigation arrivals
  useEffect(() => {
    const normalized = normalizePathname(pathname);

    if (!hasInitializedRef.current) {
      hasInitializedRef.current = true;

      if (isPortfolioSectionPath(window.location.pathname)) {
        const hashSection = getSectionIdFromHash(window.location.hash);
        if (hashSection) {
          const cleanPath = getPathFromSectionId(hashSection);
          lastSyncedPathRef.current = cleanPath;
          setActiveSection(hashSection);
          lockManualScroll();
          window.history.replaceState(null, '', cleanPath);
          requestAnimationFrame(() => {
            scrollToSection(hashSection, 'smooth');
          });
          return;
        }

        const pathSection = getSectionIdFromPath(normalized);
        if (pathSection) {
          lastSyncedPathRef.current = getPathFromSectionId(pathSection);
          setActiveSection(pathSection);
          if (pathSection !== 'hero') {
            lockManualScroll();
            requestAnimationFrame(() => {
              scrollToSection(pathSection, 'smooth');
            });
          }
          return;
        }
      }

      setActiveSection(resolveInitialSection(normalized));
      return;
    }

    // Ignore pathname updates triggered by our own pushState / replaceState / popstate
    if (normalized === lastSyncedPathRef.current) {
      return;
    }

    lastSyncedPathRef.current = normalized;
    const nextSection = resolveInitialSection(normalized);
    setActiveSection(nextSection);

    const pathSection = getSectionIdFromPath(normalized);
    if (pathSection) {
      lockManualScroll();
      requestAnimationFrame(() => {
        scrollToSection(pathSection, 'smooth');
      });
    }
  }, [pathname, lockManualScroll, setActiveSection]);

  // Synchronize scroll position, URL, browser back/forward (popstate), and legacy hash links
  useEffect(() => {
    const previousScrollRestoration =
      'scrollRestoration' in window.history ? window.history.scrollRestoration : null;

    if (previousScrollRestoration !== null && isPortfolioSectionPath(window.location.pathname)) {
      window.history.scrollRestoration = 'manual';
    }

    const handleScroll = () => {
      if (!isPortfolioSectionPath(window.location.pathname) || isManualScrollRef.current) {
        return;
      }

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      let detectedSection: SectionId = 'hero';

      if (scrollY < 80) {
        detectedSection = 'hero';
      } else if (windowHeight + scrollY >= documentHeight - 60) {
        detectedSection = 'contact';
      } else {
        for (let i = sectionOrder.length - 1; i >= 0; i--) {
          const sectionId = sectionOrder[i];
          const element = document.getElementById(sectionId);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 140) {
              detectedSection = sectionId;
              break;
            }
          }
        }
      }

      if (detectedSection !== activeSectionRef.current) {
        setActiveSection(detectedSection);
        const nextPath = getPathFromSectionId(detectedSection);
        if (normalizePathname(window.location.pathname) !== nextPath) {
          lastSyncedPathRef.current = nextPath;
          window.history.replaceState(null, '', nextPath);
        }
      }
    };

    const handlePopState = () => {
      const hashSection = getSectionIdFromHash(window.location.hash);
      const pathSection = getSectionIdFromPath(window.location.pathname);
      const targetSection = hashSection ?? pathSection;

      if (!targetSection) {
        const initial = resolveInitialSection(window.location.pathname);
        lastSyncedPathRef.current = normalizePathname(window.location.pathname);
        setActiveSection(initial);
        return;
      }

      const targetPath = getPathFromSectionId(targetSection);
      lastSyncedPathRef.current = targetPath;
      lockManualScroll();
      setActiveSection(targetSection);

      if (hashSection) {
        window.history.replaceState(null, '', targetPath);
      }

      requestAnimationFrame(() => {
        scrollToSection(targetSection, 'smooth');
      });
    };

    const handleHashChange = () => {
      if (!isPortfolioSectionPath(window.location.pathname)) {
        return;
      }
      const hashSection = getSectionIdFromHash(window.location.hash);
      if (!hashSection) {
        return;
      }
      const targetPath = getPathFromSectionId(hashSection);
      lastSyncedPathRef.current = targetPath;
      lockManualScroll();
      setActiveSection(hashSection);
      window.history.replaceState(null, '', targetPath);
      scrollToSection(hashSection, 'smooth');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      if (previousScrollRestoration !== null) {
        window.history.scrollRestoration = previousScrollRestoration;
      }
    };
  }, [lockManualScroll, setActiveSection]);

  const contextValue = useMemo(
    () => ({
      activeSection,
      navigateToSection,
    }),
    [activeSection, navigateToSection]
  );

  return (
    <SectionNavigationContext.Provider value={contextValue}>
      {children}
    </SectionNavigationContext.Provider>
  );
}

export function useSectionNavigation(): SectionNavigationContextValue {
  const context = useContext(SectionNavigationContext);
  if (!context) {
    throw new Error('useSectionNavigation must be used within a SectionNavigationProvider');
  }
  return context;
}
