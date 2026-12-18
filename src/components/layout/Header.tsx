'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Download, Menu, X } from 'lucide-react';
import Container from './Container';
import SectionLink from '@/components/navigation/SectionLink';
import { useSectionNavigation } from '@/components/navigation/SectionNavigationProvider';
import { navItems } from '@/data/navigation';

export default function Header() {
  const { activeSection } = useSectionNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#F8FAFC]/95 backdrop-blur-md border-border shadow-xs'
          : 'bg-[#F8FAFC] border-border/80'
      }`}
    >
      <Container>
        <div className="mx-auto flex h-[76px] w-full max-w-[1400px] items-center justify-between">
          {/* Left — Brand Logo */}
          <SectionLink
            href="/"
            aria-label="Md Rakib Hossen - Home"
            className="group flex items-center transition-opacity hover:opacity-90"
            onNavigate={() => setMobileMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="Md Rakib Hossen Logo"
              width={54}
              height={32}
              priority
              className="h-8 w-auto object-contain"
            />
          </SectionLink>

          {/* Center — Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7 xl:gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <SectionLink
                  key={item.href}
                  href={item.href}
                  onNavigate={() => setMobileMenuOpen(false)}
                  className={`relative text-[14px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-primary font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-primary" />
                  )}
                </SectionLink>
              );
            })}
          </nav>

          {/* Right — Actions */}
          <div className="hidden sm:flex items-center">
            <a
              href="/cv.pdf"
              download="Md_Rakib_Hossen_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 shadow-2xs"
            >
              <Download className="h-4 w-4 text-slate-500" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-primary"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Tablet Hamburger (768px-1023px) */}
          <div className="hidden sm:flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:outline-hidden focus:ring-2 focus:ring-primary"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed inset-0 top-[76px] z-40 lg:hidden bg-slate-900/40 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="border-b border-border bg-[#F8FAFC] px-5 py-6 shadow-lg max-h-[calc(100vh-76px)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <SectionLink
                    key={item.href}
                    href={item.href}
                    onNavigate={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </SectionLink>
                );
              })}
            </nav>

            <div className="mt-6 flex flex-col gap-3 pt-6 border-t border-slate-200">
              <a
                href="/cv.pdf"
                download="Md_Rakib_Hossen_CV.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
              >
                <Download className="h-4 w-4 text-slate-500" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
