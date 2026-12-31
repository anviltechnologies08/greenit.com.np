import { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { PageKey } from '../data/greenItContent';

interface HeaderProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
}

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'solutions', label: 'Solutions' },
  { key: 'services', label: 'Services' },
  { key: 'customers', label: 'Customers' },
  { key: 'careers', label: 'Careers' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageKey) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 border-b transition-all duration-200 ${
        scrolled
          ? 'border-[#DCE5E0] bg-white/95 shadow-[0_6px_20px_-14px_rgba(14,23,20,0.16)] backdrop-blur-md'
          : 'border-[#E2E8E5] bg-[#F8FAF9]/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[66px] sm:h-[74px] lg:h-[84px] max-w-7xl 2xl:max-w-[1440px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Zone 1: Brand Logo */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Green IT Solutions"
          className="inline-flex items-center shrink-0 rounded-lg transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#057A55]"
        >
          <img
            src="/assets/aistudio/Gemini_Generated_Image_da95e3deffccff02_19df69c7.png"
            alt="Green IT Solutions"
            className="h-[48px] sm:h-[56px] lg:h-[68px] w-auto object-contain"
          />
        </a>

        {/* Zone 2: 6 concise single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden md:flex h-full items-center gap-4 lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.key;
            return (
              <a
                key={item.key}
                href={`#/${item.key === 'home' ? '' : item.key}`}
                onClick={(e) => handleLinkClick(e, item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex h-full items-center text-sm lg:text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#057A55] ${
                  isActive
                    ? 'text-[#057A55] font-semibold'
                    : 'text-[#4A5B54] hover:text-[#0E1714]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#057A55] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#057A55] px-4 py-2 lg:px-5 lg:py-2.5 text-xs lg:text-sm font-semibold text-white transition-all duration-150 hover:bg-[#046C4E] hover:shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#057A55] cursor-pointer"
          >
            Contact Us
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-[#E2E8E5] bg-white text-[#0E1714] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden max-h-[calc(100dvh-66px)] overflow-y-auto border-t border-[#E2E8E5] bg-white px-4 py-4 shadow-lg animate-panel-fade"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.key;
              return (
                <a
                  key={item.key}
                  href={`#/${item.key === 'home' ? '' : item.key}`}
                  onClick={(e) => handleLinkClick(e, item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#057A55]/10 text-[#057A55]'
                      : 'text-[#2F3E38] hover:bg-[#EDF2EF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#057A55] px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
